// Assignment 1: MongoDB CRUD, filters, projections, sorting, counts and relationships
const d = db.getSiblingDB("library_lending_db");

// Counts
print("Members:", d.members_clean.countDocuments());
print("Books:", d.books_clean.countDocuments());
print("Loans:", d.loans_clean.countDocuments());

// FILTER: current overdue loans
print("Overdue loans:");
printjson(d.loans_clean.find({status:"Overdue"}).toArray());

// PROJECTION: show selected member fields only
print("Member directory:");
printjson(d.members_clean.find({}, {_id:0,member_id:1,member_name:1,city:1,membership_type:1}).limit(10).toArray());

// SORT: newest loan dates first
print("Latest 10 loans:");
printjson(d.loans_clean.find({}, {_id:0,loan_id:1,book_id:1,member_id:1,loan_date:1,status:1}).sort({loan_date:-1}).limit(10).toArray());

// COUNT: loans by status
print("Loan status counts:");
printjson(d.loans_clean.aggregate([{$group:{_id:"$status",loan_count:{$sum:1}}},{$sort:{loan_count:-1}}]).toArray());

// RELATIONSHIP-AWARE QUERY: loan + member + book details using $lookup
print("Loan details with member and book:");
printjson(d.loans_clean.aggregate([
 {$lookup:{from:"members_clean",localField:"member_id",foreignField:"member_id",as:"member"}},
 {$unwind:"$member"},
 {$lookup:{from:"books_clean",localField:"book_id",foreignField:"book_id",as:"book"}},
 {$unwind:"$book"},
 {$project:{_id:0,loan_id:1,member_name:"$member.member_name",city:"$member.city",
            membership_type:"$member.membership_type",book_title:"$book.title",
            genre:"$book.genre",loan_date:1,due_date:1,status:1,fine_inr:1}},
 {$sort:{loan_id:1}},{$limit:12}
]).toArray());

// EMBEDDED / REFERENCED DESIGN: member and book are referenced by IDs;
// a loan is the transaction document connecting the two entities.

// CRUD demonstration on a temporary test record (safe to rerun)
d.members_clean.deleteMany({member_id:99999});
d.members_clean.insertOne({member_id:99999,member_name:"Temporary Test Member",city:"Delhi",
 membership_type:"Public",join_date:new Date("2026-01-01"),active:true});
print("Inserted temporary record:", d.members_clean.findOne({member_id:99999}));
d.members_clean.updateOne({member_id:99999},{$set:{membership_type:"Student"}});
print("Updated temporary record:", d.members_clean.findOne({member_id:99999}));
d.members_clean.deleteOne({member_id:99999});
print("Temporary record after delete:", d.members_clean.findOne({member_id:99999}));
