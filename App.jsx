import React,{ useState } from "react";

// ======= Person / Student / Teacher classes =======
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  displayInfo() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
  introduce() {
    return `Hello, I'm ${this.name} and I'm ${this.age} years old.`;
  }
}

class Student extends Person {
  constructor(name, age, grade, course) {
    super(name, age);
    this.grade = grade;
    this.course = course;
  }
  displayInfo() {
    return `${super.displayInfo()}, Grade: ${this.grade}, Course: ${this.course}`;
  }
  introduce() {
    return `${super.introduce()} I'm a student studying ${this.course} and I'm in grade ${this.grade}.`;
  }
  study() {
    return `${this.name} is studying ${this.course}.`;
  }
}

class Teacher extends Person {
  constructor(name, age, subject, department) {
    super(name, age);
    this.subject = subject;
    this.department = department;
  }
  displayInfo() {
    return `${super.displayInfo()}, Subject: ${this.subject}, Department: ${this.department}`;
  }
  introduce() {
    return `${super.introduce()} I'm a teacher in the ${this.department} department, teaching ${this.subject}.`;
  }
  teach() {
    return `${this.name} is teaching ${this.subject} in the ${this.department} department.`;
  }
}

// ======= React UI =======
export default function App() {
  const [people, setPeople] = useState([
    new Person("Alice Johnson", 30),
    new Student("Bob Smith", 20, "A", "Computer Science"),
    new Teacher("Dr. Sarah Wilson", 45, "Mathematics", "Science"),
  ]);

  const [type, setType] = useState("student"); 
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [a, setA] = useState(""); 
  const [b, setB] = useState(""); 

  const resetForm = () => {
    setName("");
    setAge("");
    setA("");
    setB("");
  };

  const addPerson = () => {
    if (!name.trim()) return alert("Please enter a name.");
    const ageNum = parseInt(age, 10);
    if (!ageNum || ageNum <= 0) return alert("Please enter a valid age.");

    let newObj;
    if (type === "person") newObj = new Person(name.trim(), ageNum);
    else if (type === "student") newObj = new Student(name.trim(), ageNum, a.trim() || "N/A", b.trim() || "N/A");
    else newObj = new Teacher(name.trim(), ageNum, a.trim() || "N/A", b.trim() || "N/A");

    setPeople((p) => [...p, newObj]);
    resetForm();
  };

  const removeAt = (index) => {
    setPeople((p) => p.filter((_, i) => i !== index));
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 8 }}>Person Class Demo (React)</h1>
      <p style={{ color: '#444', marginTop: 0 }}>This small demo shows inheritance, method overriding and polymorphism rendered in a browser UI.</p>

      <section style={{ marginTop: 18, padding: 12, border: '1px solid #eee', borderRadius: 8, background: '#fafafa' }}>
        <h2 style={{ margin: '6px 0' }}>Add a new item</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <label style={{ display: 'flex', flexDirection: 'column' }}>
            Type
            <select value={type} onChange={(e) => setType(e.target.value)} style={{ padding: 6 }}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="person">Person</option>
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column' }}>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} style={{ padding: 6 }} placeholder="Full name" />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column' }}>
            Age
            <input value={age} onChange={(e) => setAge(e.target.value)} style={{ padding: 6 }} placeholder="e.g. 25" />
          </label>

          {type === 'student' && (
            <>
              <label style={{ display: 'flex', flexDirection: 'column' }}>
                Grade
                <input value={a} onChange={(e) => setA(e.target.value)} style={{ padding: 6 }} placeholder="e.g. A, B+" />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column' }}>
                Course
                <input value={b} onChange={(e) => setB(e.target.value)} style={{ padding: 6 }} placeholder="e.g. Computer Science" />
              </label>
            </>
          )}

          {type === 'teacher' && (
            <>
              <label style={{ display: 'flex', flexDirection: 'column' }}>
                Subject
                <input value={a} onChange={(e) => setA(e.target.value)} style={{ padding: 6 }} placeholder="e.g. Physics" />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column' }}>
                Department
                <input value={b} onChange={(e) => setB(e.target.value)} style={{ padding: 6 }} placeholder="e.g. Science" />
              </label>
            </>
          )}

          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button onClick={addPerson} style={{ padding: '8px 12px', cursor: 'pointer' }}>Add</button>
          </div>
        </div>
      </section>

      <section style={{ marginTop: 18 }}>
        <h2>People</h2>
        <div style={{ display: 'grid', gap: 12 }}>
          {people.map((p, idx) => (
            <div key={idx} style={{ border: '1px solid #e6e6e6', padding: 12, borderRadius: 8, display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontWeight: 600 }}>{p.constructor.name}</div>
                <div>{p.displayInfo()}</div>
                <div style={{ color: '#555' }}>{p.introduce()}</div>
                {p instanceof Student && <div style={{ color: '#333' }}>{p.study()}</div>}
                {p instanceof Teacher && <div style={{ color: '#333' }}>{p.teach()}</div>}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <button onClick={() => removeAt(idx)} style={{ background: '#ff6666', color: 'white', border: 'none', padding: '6px 10px', borderRadius: 6, cursor: 'pointer' }}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 18, fontSize: 13, color: '#666' }}>
        <div><strong>Notes:</strong> This demo stores real JS class instances in React state for simplicity so you can call displayInfo() / introduce() directly. In a production app you'd usually store plain objects or normalized data. </div>
      </section>
    </div>
  );
}
