// Assignment 1 – Library Lending Management System
// Database: library_lending_db
use("library_lending_db");

// 1. Inspect available collections
show collections;

// 2. Count Members, Books and Loans
db.members.countDocuments();
db.books.countDocuments();
db.loans.countDocuments();

// 3. Inspect one document from each collection
db.members.findOne();
db.books.findOne();
db.loans.findOne();

// 4. Find a particular loan (example shown in the student's Shell screenshots)
db.loans.find({ loan_id: 3001 }).toArray();

// 5. Identify duplicate loan IDs
db.loans.aggregate([
  { $group: { _id: "$loan_id", count: { $sum: 1 } } },
  { $match: { count: { $gt: 1 } } }
]).toArray();

// 6. Create loans_clean by retaining the first document for each loan_id
db.loans.aggregate([
  { $sort: { _id: 1 } },
  { $group: { _id: "$loan_id", record: { $first: "$$ROOT" } } },
  { $replaceRoot: { newRoot: "$record" } },
  { $out: "loans_clean" }
]);

// 7. Verify cleaned loan count
db.loans_clean.countDocuments();

// 8. Summarise loan status
db.loans_clean.aggregate([
  { $group: { _id: "$status", total_loans: { $sum: 1 } } },
  { $sort: { total_loans: -1 } }
]).toArray();

// 9. Summarise fines
db.loans_clean.aggregate([
  { $group: {
      _id: null,
      total_fine: { $sum: "$fine_inr" },
      average_fine: { $avg: "$fine_inr" },
      maximum_fine: { $max: "$fine_inr" }
  } }
]).toArray();

// 10. Join loans with member and book details; display up to 10 records
db.loans_clean.aggregate([
  { $lookup: { from: "members", localField: "member_id", foreignField: "member_id", as: "member" } },
  { $unwind: "$member" },
  { $lookup: { from: "books", localField: "book_id", foreignField: "book_id", as: "book" } },
  { $unwind: "$book" },
  { $project: {
      _id: 0, loan_id: 1,
      member_name: "$member.member_name",
      book_title: "$book.title",
      genre: "$book.genre", status: 1, fine_inr: 1
  } },
  { $limit: 10 }
]).toArray();

// 11. Check missing member or book references
db.loans_clean.aggregate([
  { $lookup: { from: "members", localField: "member_id", foreignField: "member_id", as: "member" } },
  { $lookup: { from: "books", localField: "book_id", foreignField: "book_id", as: "book" } },
  { $match: { $or: [ { member: { $eq: [] } }, { book: { $eq: [] } } ] } }
]).toArray();
