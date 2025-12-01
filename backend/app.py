from flask import Flask, request, jsonify
from flask_cors import CORS # Import CORS

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

# Simple list to store tasks. Each task is now a dictionary with an ID.
todo_list = [
    {"id": 1, "task": "Buy groceries"},
    {"id": 2, "task": "Complete Flask tutorial"},
    {"id": 3, "task": "Walk the dog"}
]
current_id = 3

# --- API Routes ---

# 1. GET Route: Returns the list of todos as JSON
@app.route('/api/todos', methods=['GET'])
def get_todos():
    # Returns the list of tasks as a JSON response
    return jsonify(todo_list)

# 2. POST Route: Adds a new todo item
@app.route('/api/todos', methods=['POST'])
def add_todo():
    global current_id
    data = request.get_json() # Get JSON data sent from React
    new_task = data.get('task')
    
    if new_task:
        current_id += 1
        new_todo = {"id": current_id, "task": new_task}
        todo_list.append(new_todo)
        # Return the newly created task to the frontend
        return jsonify(new_todo), 201 # 201 Created status
    
    return jsonify({"error": "No task provided"}), 400 # 400 Bad Request

# --- Run the App ---
if __name__ == '__main__':
    # Flask will run on http://127.0.0.1:5000
    app.run(debug=True)