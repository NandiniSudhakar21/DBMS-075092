# Reproducible synthetic library dataset generator
# Run: python generate_dataset.py
# Fixed seed ensures identical data.
import random, json
from pathlib import Path
from datetime import date, timedelta
r=random.Random(20261212)
out=Path(__file__).parent/"data"/"raw"; out.mkdir(parents=True,exist_ok=True)
cities=["Delhi","Mumbai","Pune","Jaipur","Gurugram"]
types=["Student","Faculty","Public"]
members=[{"member_id":1001+i,"member_name":f"Member {i+1:02d}","city":cities[i%5],
"membership_type":types[i%3],"join_date":(date(2025,1,1)+timedelta(days=r.randint(0,500))).isoformat(),"active":True if (i+1)%11 else False} for i in range(30)]
titles=[("The Silent River","Asha Mehta","Fiction"),("Basics of Astronomy","R. Kapoor","Science"),("Finance for Everyone","Neel Shah","Business"),("India Through Time","M. Rao","History"),("Python Fundamentals","K. Iyer","Technology"),("Modern Short Stories","S. Das","Literature"),("The Blue Window","A. Sen","Fiction"),("Human Biology","P. Nair","Science"),("Understanding Markets","V. Khanna","Business"),("World Civilisations","T. Bose","History"),("Data and Decisions","R. Menon","Technology"),("Poems at Dawn","L. Roy","Literature"),("A City of Stars","N. Jain","Fiction"),("Climate and Earth","D. Verma","Science"),("Corporate Finance","A. Bhat","Business"),("Freedom Narratives","S. Ali","History"),("Networks Explained","J. Thomas","Technology"),("The Last Monsoon","P. Ghosh","Literature"),("Hidden Footprints","M. Suri","Fiction"),("Chemistry Around Us","K. Dutta","Science"),("Entrepreneurship Today","R. Sethi","Business"),("Ancient Trade Routes","N. Pillai","History"),("Machine Learning Intro","A. Kulkarni","Technology"),("Letters from Home","I. Paul","Literature"),("The Paper Garden","T. Kapoor","Fiction")]
books=[{"book_id":2001+i,"title":t,"author":a,"genre":g,"publication_year":r.randint(2005,2024),"copies_owned":r.randint(2,8)} for i,(t,a,g) in enumerate(titles)]
loans=[]
for i in range(1,121):
 m=r.choice(members); b=r.choice(books); ld=date(2026,1,1)+timedelta(days=r.randint(0,179)); due=ld+timedelta(days=14)
 st=r.choices(["Returned","Issued","Overdue"],weights=[.65,.20,.15])[0]
 ret=max(ld,due+timedelta(days=r.randint(-5,12))) if st=="Returned" else None
 fine=max(0,(ret-due).days)*5 if ret else (max(0,(date(2026,6,30)-due).days)*5 if st=="Overdue" else 0)
 loans.append({"loan_id":3000+i,"member_id":m["member_id"],"book_id":b["book_id"],"loan_date":ld.isoformat(),"due_date":due.isoformat(),"return_date":ret.isoformat() if ret else None,"status":st,"fine_inr":fine})
members[3]["membership_type"]="student"; books[2]["genre"]="business"
loans[4]["status"]=" returned "; loans[9]["fine_inr"]=-25; loans[14]["member_id"]=9999; loans[19]["loan_date"]="not-a-date"; loans.append(dict(loans[0]))
for name,rows in [("members_raw",members),("books_raw",books),("loans_raw",loans)]:
 (out/f"{name}.json").write_text(json.dumps(rows,indent=2))
print("Generated synthetic raw files:",len(members),len(books),len(loans))
