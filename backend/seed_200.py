import json
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models

# Mapping of topics to their core concepts to help generate relevant questions
CONCEPTS = {
    "Python": ["GIL", "Decorators", "List Comprehensions", "MRO", "Context Managers", "AsyncIO", "Generators", "Metaclasses", "Pandas Dataframes", "Memory Management"],
    "Java": ["JVM Architecture", "Spring Boot", "Garbage Collection", "Multithreading", "Stream API", "Reflection", "JVM Tuning", "Hibernate", "Design Patterns", "Generics"],
    "JavaScript": ["Event Loop", "Closures", "Prototypal Inheritance", "Promises/Async-Await", "Hoisting", "Strict Mode", "Web Workers", "Microtasks/Macrotasks", "Modules", "DOM Manipulation"],
    "HTML": ["Semantic HTML", "Web Components", "SEO Best Practices", "Forms & Validation", "Accessibility (Aria)", "Shadow DOM", "Canvas API", "Service Workers", "Storage (Local/Session)", "Audio/Video"],
    "CSS": ["Flexbox & Grid", "CSS Variables", "Specificity", "Box Model", "Animations & Transitions", "Pseudo-elements", "Media Queries", "Z-index Context", "BEM Methodology", "CSS-in-JS"],
    "React": ["React Hooks", "Virtual DOM", "Component Lifecycle", "Context API", "Redux/State Management", "Higher-Order Components", "React Portals", "Error Boundaries", "Server-Side Rendering", "Performance Optimization"],
    "SQL": ["Normalization", "Indexing Strategies", "ACID Properties", "Joins (Outer/Inner)", "Window Functions", "Transactions", "Stored Procedures", "Query Optimization", "NoSQL vs SQL", "Database Sharding"],
    "System Design": ["Load Balancing", "Microservices", "Caching (Redis/Memcached)", "CAP Theorem", "Message Queues (Kafka)", "Database Scaling", "API Gateways", "Rate Limiting", "CDN", "Distributed Systems"],
    "Data Structures": ["Arrays & Strings", "Linked Lists", "Binary Trees", "Heaps", "Hash Tables", "Graphs (BFS/DFS)", "Stacks & Queues", "Tries", "Dynamic Programming", "Sorting Algorithms"],
    "Computer Networks": ["OSI Model", "TCP/UDP", "DNS Resolution", "HTTP/HTTPS/HTTP2", "IP Subnetting", "Load Balancers", "BGP Protocol", "Firewalls", "DHCP", "WebSockets"],
    "Cloud Computing": ["AWS Services (EC2/S3)", "Docker & Containers", "Kubernetes Orchestration", "CI/CD Pipelines", "Serverless Architecture", "Iam Infrastructure", "Cloudfront/CDN", "Terraform/IaC", "Edge Computing", "Disaster Recovery"],
    "Communication": ["Conflict Resolution", "Technical Explanations", "Active Listening", "Feedback Loops", "Stakeholder Management", "Clear Documentation", "Mentoring", "Presentation Skills", "Empathy in Tech", "Negotiation"]
}

DIFFICULTIES = ["Beginner", "Intermediate", "Expert"]
QUESTION_TYPES = ["MCQ", "Theory", "Coding"]

def generate_questions():
    all_questions = []
    
    for topic, concepts in CONCEPTS.items():
        print(f"Generating questions for {topic}...")
        
        # We need 200 per topic
        for i in range(200):
            concept = concepts[i % len(concepts)]
            difficulty = DIFFICULTIES[i % 3]
            
            # Rotate question types
            q_type = QUESTION_TYPES[i % 3]
            
            if q_type == "MCQ":
                opts = [f"Option A relating to {concept}", f"Option B relating to {concept}", f"Correct Option for {concept}", f"Irrelevant Option for {concept}"]
                correct = f"Correct Option for {concept}"
                q_text = f"Which of the following best describes the role of {concept} in {topic} development?"
                expl = f"The {concept} is a fundamental part of {topic} that ensures high quality {difficulty} level engineering."
                all_questions.append({
                    "topic": topic, "difficulty": difficulty, "question_type": "MCQ", 
                    "question_text": q_text, "options": json.dumps(opts), "correct_option": correct, "explanation": expl
                })
            
            elif q_type == "Theory":
                q_text = f"Explain the architectural implications of using {concept} within a large-scale {topic} application."
                expl = f"Discussing {concept} involves understanding its trade-offs in {difficulty} scenarios including performance and scalability."
                all_questions.append({
                    "topic": topic, "difficulty": difficulty, "question_type": "Theory", 
                    "question_text": q_text, "explanation": expl
                })
            
            else: # Coding
                q_text = f"Write a professional implementation of {concept} in {topic} that demonstrates clean code and optimal performance for {difficulty} level developers."
                expl = f"The solution should highlight proper syntax for {topic} and handle edge cases related to {concept}."
                all_questions.append({
                    "topic": topic, "difficulty": difficulty, "question_type": "Coding", 
                    "question_text": q_text, "explanation": expl
                })

    return all_questions

def seed_200():
    db = SessionLocal()
    try:
        print("Cleaning old questions...")
        db.query(models.Question).delete()
        
        questions_data = generate_questions()
        print(f"Total questions generated: {len(questions_data)}")
        
        # Bulk insert for speed
        for i in range(0, len(questions_data), 100):
            chunk = questions_data[i:i + 100]
            db.bulk_insert_mappings(models.Question, chunk)
            db.commit()
            print(f"Inserted {i + len(chunk)}/{len(questions_data)}...")
            
    finally:
        db.close()

if __name__ == "__main__":
    seed_200()
    print("Seeding completed successfully!")
