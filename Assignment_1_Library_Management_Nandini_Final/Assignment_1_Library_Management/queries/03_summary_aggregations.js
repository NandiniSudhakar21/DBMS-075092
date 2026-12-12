// Basic summary pipelines for optional charts / further exploration
const d = db.getSiblingDB("library_lending_db");
const pipelines = {
  genre_usage: [
    {$lookup:{from:"books_clean",localField:"book_id",foreignField:"book_id",as:"book"}},
    {$unwind:"$book"},
    {$group:{_id:"$book.genre",loan_count:{$sum:1},fines_inr:{$sum:"$fine_inr"}}},
    {$sort:{loan_count:-1}}
  ],
  city_usage: [
    {$lookup:{from:"members_clean",localField:"member_id",foreignField:"member_id",as:"member"}},
    {$unwind:"$member"},
    {$group:{_id:"$member.city",loan_count:{$sum:1},fines_inr:{$sum:"$fine_inr"}}},
    {$sort:{loan_count:-1}}
  ],
  membership_usage: [
    {$lookup:{from:"members_clean",localField:"member_id",foreignField:"member_id",as:"member"}},
    {$unwind:"$member"},
    {$group:{_id:"$member.membership_type",loan_count:{$sum:1}}},
    {$sort:{loan_count:-1}}
  ],
  monthly_loans: [
    {$group:{_id:{$dateToString:{format:"%Y-%m",date:"$loan_date"}},loan_count:{$sum:1}}},
    {$sort:{_id:1}}
  ]
};
for (const [name,p] of Object.entries(pipelines)) {
  print("\\n"+name.toUpperCase());
  printjson(d.loans_clean.aggregate(p).toArray());
}
