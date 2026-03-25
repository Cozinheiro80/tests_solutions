claims = [
    {"id": 1, "type": "incapacity", "amount": 1200, "status": "open"},
    {"id": 2, "type": "death", "amount": 5000, "status": "closed"},
    {"id": 3, "type": "incapacity", "amount": 1800, "status": "open"},
    {"id": 4, "type": "invalidity", "amount": 2500, "status": "closed"},
    {"id": 5, "type": "death", "amount": 3200, "status": "open"},
]

def get_total_open_amount(claims):
    return sum(claim["amount"] for claim in claims if claim["status"] == "open")

def count_claims_by_type(claims):
    counts = {}

    for claim in claims:
        claim_type = claim["type"]
        counts[claim_type] = counts.get(claim_type, 0) + 1

    return counts

def get_type_with_highest_total_amount(claims):
    totals = {}

    for claim in claims:
        claim_type = claim["type"]
        totals[claim_type] = totals.get(claim_type, 0) + claim["amount"]

    best_type = max(totals, key=totals.get)
    return {"type": best_type, "total_amount": totals[best_type]}

def get_open_claims_sorted_by_amount(claims):
    open_claims = [claim for claim in claims if claim["status"] == "open"]
    return sorted(open_claims, key=lambda claim: claim["amount"], reverse=False)

def build_summary(claims):
    return {
        "total_open_amount": get_total_open_amount(claims),
        "count_by_type": count_claims_by_type(claims),
        "highest_type_total": get_type_with_highest_total_amount(claims),
        "open_claims_sorted": get_open_claims_sorted_by_amount(claims),
    }

# print(get_total_open_amount(claims))
# print(count_claims_by_type(claims))
# print(get_type_with_highest_total_amount(claims))
# print(get_open_claims_sorted_by_amount(claims))
# print(build_summary(claims))

# ## Verison pandas
# import pandas as pd

# claims = [
#     {"id": 1, "type": "incapacity", "amount": 1200, "status": "open"},
#     {"id": 2, "type": "death", "amount": 5000, "status": "closed"},
#     {"id": 3, "type": "incapacity", "amount": 1800, "status": "open"},
#     {"id": 4, "type": "invalidity", "amount": 2500, "status": "closed"},
#     {"id": 5, "type": "death", "amount": 3200, "status": "open"},
# ]

# df = pd.DataFrame(claims)

# def get_total_open_amount(df):
#     return df.loc[df["status"] == "open", "amount"].sum()

# def count_claims_by_type(df):
#     return df["type"].value_counts().to_dict()

# def get_type_with_highest_total_amount(df):
#     totals = df.groupby("type", as_index=False)["amount"].sum()
#     best_row = totals.loc[totals["amount"].idxmax()]
#     return {"type": best_row["type"], "total_amount": int(best_row["amount"])}

# def get_open_claims_sorted_by_amount(df):
#     open_claims = df[df["status"] == "open"].sort_values(by="amount", ascending=False)
#     return open_claims.to_dict(orient="records")

# def build_summary(df):
#     return {
#         "total_open_amount": int(get_total_open_amount(df)),
#         "count_by_type": count_claims_by_type(df),
#         "highest_type_total": get_type_with_highest_total_amount(df),
#         "open_claims_sorted": get_open_claims_sorted_by_amount(df),
#     }

# print(get_total_open_amount(df))
# print(count_claims_by_type(df))
# print(get_type_with_highest_total_amount(df))
# print(get_open_claims_sorted_by_amount(df))
# print(build_summary(df))