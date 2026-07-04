import os, sqlite3
from flask import Flask, render_template

app=Flask(__name__)
DB='inventory.db'

def init_db():
    con=sqlite3.connect(DB)
    con.execute('''CREATE TABLE IF NOT EXISTS products(
    id TEXT PRIMARY KEY,name TEXT,category TEXT,quantity INTEGER,price REAL,description TEXT)''')
    con.close()
init_db()

@app.route("/")
def home():
    return render_template("index.html")

if __name__=="__main__":
    port=int(os.environ.get("PORT",5000))
    app.run(host="0.0.0.0",port=port,debug=True)
