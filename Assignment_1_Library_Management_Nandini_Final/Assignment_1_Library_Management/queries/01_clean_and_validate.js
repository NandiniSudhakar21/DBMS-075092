// Assignment 1: Library Lending Management — data cleaning
// Import data/raw/*.json into raw_members, raw_books, raw_loans first.
// Run: mongosh "YOUR_CONNECTION_STRING" --file queries/01_clean_and_validate.js
const d = db.getSiblingDB("library_lending_db");
const rawMembers = d.raw_members.find().toArray();
const rawBooks = d.raw_books.find().toArray();
const rawLoans = d.raw_loans.find().toArray();

function norm(s){ return String(s || "").trim().toLowerCase().replace(/\b\w/g, c => c.toUpperCase()); }
const memberIds = new Set(rawMembers.map(x => Number(x.member_id)));
const bookIds = new Set(rawBooks.map(x => Number(x.book_id)));

const cleanMembers = rawMembers.map(x => ({
  member_id:Number(x.member_id), member_name:String(x.member_name).trim(),
  city:norm(x.city), membership_type:norm(x.membership_type),
  join_date:new Date(x.join_date+"T00:00:00Z"), active:Boolean(x.active)
}));
const cleanBooks = rawBooks.map(x => ({
  book_id:Number(x.book_id), title:String(x.title).trim(), author:String(x.author).trim(),
  genre:norm(x.genre), publication_year:Number(x.publication_year),
  copies_owned:Number(x.copies_owned)
}));

const seen = new Set(), cleanLoans = [];
let duplicateRemoved=0, brokenMemberRemoved=0, invalidDateRemoved=0,
    statusNormalised=0, negativeFineCorrected=0, brokenBookRemoved=0;
for (const x of rawLoans) {
  const id=Number(x.loan_id);
  if (seen.has(id)) { duplicateRemoved++; continue; }
  seen.add(id);
  if (!memberIds.has(Number(x.member_id))) { brokenMemberRemoved++; continue; }
  if (!bookIds.has(Number(x.book_id))) { brokenBookRemoved++; continue; }
  const ld=new Date(x.loan_date+"T00:00:00Z");
  const dd=new Date(x.due_date+"T00:00:00Z");
  if (isNaN(ld.getTime()) || isNaN(dd.getTime())) { invalidDateRemoved++; continue; }
  const st=norm(x.status);
  if (st !== x.status) statusNormalised++;
  let fine=Number(x.fine_inr);
  if (!Number.isFinite(fine) || fine < 0) { fine=0; negativeFineCorrected++; }
  cleanLoans.push({
    loan_id:id, member_id:Number(x.member_id), book_id:Number(x.book_id),
    loan_date:ld, due_date:dd,
    return_date:x.return_date ? new Date(x.return_date+"T00:00:00Z") : null,
    status:st, fine_inr:fine
  });
}
for (const c of ["members_clean","books_clean","loans_clean"]) d[c].drop();
d.members_clean.insertMany(cleanMembers);
d.books_clean.insertMany(cleanBooks);
d.loans_clean.insertMany(cleanLoans);
d.members_clean.createIndex({member_id:1},{unique:true});
d.books_clean.createIndex({book_id:1},{unique:true});
d.loans_clean.createIndex({loan_id:1},{unique:true});
d.loans_clean.createIndex({member_id:1});
d.loans_clean.createIndex({book_id:1});
print("RAW COUNTS", {members:rawMembers.length, books:rawBooks.length, loans:rawLoans.length});
print("CLEAN COUNTS", {members:d.members_clean.countDocuments(), books:d.books_clean.countDocuments(), loans:d.loans_clean.countDocuments()});
print("CLEANING ACTIONS", {duplicateRemoved,brokenMemberRemoved,brokenBookRemoved,invalidDateRemoved,statusNormalised,negativeFineCorrected});
print("POST-CLEAN CHECKS: duplicate loan IDs", d.loans_clean.aggregate([{$group:{_id:"$loan_id",n:{$sum:1}}},{$match:{n:{$gt:1}}}]).toArray());
print("POST-CLEAN CHECKS: broken member references", d.loans_clean.aggregate([{$lookup:{from:"members_clean",localField:"member_id",foreignField:"member_id",as:"m"}},{$match:{m:{$size:0}}}]).toArray());
print("POST-CLEAN CHECKS: broken book references", d.loans_clean.aggregate([{$lookup:{from:"books_clean",localField:"book_id",foreignField:"book_id",as:"b"}},{$match:{b:{$size:0}}}]).toArray());
print("POST-CLEAN CHECKS: negative fines", d.loans_clean.find({fine_inr:{$lt:0}}).toArray());
