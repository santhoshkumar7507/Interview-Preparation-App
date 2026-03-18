import sqlite3
conn = sqlite3.connect('interview.db')
cursor = conn.cursor()
cursor.execute("SELECT name, email FROM users")
users = cursor.fetchall()
print("Registered Users:")
for user in users:
    print(f"- {user[0]} ({user[1]})")
conn.close()
