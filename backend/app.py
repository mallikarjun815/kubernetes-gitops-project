
from flask import Flask, jsonify, request
from flask_cors import CORS
from bson import ObjectId
from bson.errors import InvalidId

from db import employees_collection

app = Flask(__name__)
CORS(app)


# Convert MongoDB document into JSON-friendly employee data
def serialize_employee(employee):
    return {
        "id": str(employee["_id"]),
        "name": employee["name"],
        "role": employee["role"]
    }


# HOME
@app.route("/")
def home():
    return jsonify({
        "message": "Employee Management API is running"
    })


# GET: Fetch all employees
@app.route("/employee", methods=["GET"])
def get_employees():
    employees = employees_collection.find()

    result = [
        serialize_employee(employee)
        for employee in employees
    ]

    return jsonify(result), 200


# POST: Add employee
@app.route("/employee", methods=["POST"])
def add_employee():
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    role = data.get("role", "").strip()

    if not name or not role:
        return jsonify({
            "error": "Name and role are required"
        }), 400

    employee = {
        "name": name,
        "role": role
    }

    result = employees_collection.insert_one(employee)

    saved_employee = employees_collection.find_one({
        "_id": result.inserted_id
    })

    return jsonify(serialize_employee(saved_employee)), 201


# PUT: Update employee
@app.route("/employee/<employee_id>", methods=["PUT"])
def update_employee(employee_id):
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    role = data.get("role", "").strip()

    if not name or not role:
        return jsonify({
            "error": "Name and role are required"
        }), 400

    try:
        object_id = ObjectId(employee_id)
    except InvalidId:
        return jsonify({
            "error": "Invalid employee ID"
        }), 400

    result = employees_collection.update_one(
        {"_id": object_id},
        {"$set": {
            "name": name,
            "role": role
        }}
    )

    if result.matched_count == 0:
        return jsonify({
            "error": "Employee not found"
        }), 404

    updated_employee = employees_collection.find_one({
        "_id": object_id
    })

    return jsonify(serialize_employee(updated_employee)), 200


# DELETE: Delete employee
@app.route("/employee/<employee_id>", methods=["DELETE"])
def delete_employee(employee_id):
    try:
        object_id = ObjectId(employee_id)
    except InvalidId:
        return jsonify({
            "error": "Invalid employee ID"
        }), 400

    result = employees_collection.delete_one({
        "_id": object_id
    })

    if result.deleted_count == 0:
        return jsonify({
            "error": "Employee not found"
        }), 404

    return jsonify({
        "message": "Employee deleted successfully"
    }), 200


# HEALTH CHECK
@app.route("/healthy")
def health():
    return jsonify({
        "status": "Healthy"
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
