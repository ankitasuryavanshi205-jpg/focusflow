import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import { useEffect, useState } from "react";
import axios from "axios";


function Dashboard() {

  const [subject, setSubject] = useState("");
  const [duration, setDuration] = useState("");
  const [tasks, setTasks] = useState([]);
  const progress = tasks.length * 10;
  const totalTasks = tasks.length;

const totalHours = tasks.reduce(
  (sum, task) => sum + Number(task.duration),
  0
);

const chartData = tasks.map((task) => ({
  name: task.subject,
  value: Number(task.duration),
}));
  const [suggestion, setSuggestion] = useState("");
  const [schedule, setSchedule] = useState("");
  const [streak, setStreak] = useState(0);

  // FETCH TASKS
  const fetchTasks = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/tasks"
      );

      console.log(response.data);

      setTasks(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  // LOAD TASKS
  useEffect(() => {

    fetchTasks();

  }, []);

  // ADD TASK
  const addTask = async () => {

    if (!subject || !duration) {

      alert("Fill all fields");

      return;

    }

    try {

      const response = await axios.post(
        "http://localhost:5000/tasks/add",
        {
          subject,
          duration,
        }
      );

      console.log(response.data);

      // REFRESH TASKS
      fetchTasks();

      // CLEAR INPUTS
      setSubject("");
      setDuration("");
      setStreak(streak + 1);

    } catch (error) {

      console.log(error);

      alert("Task not added");

    }

  };
  const getSuggestion = () => {

  if (subject.toLowerCase() === "dsa") {

    setSuggestion(
      "Practice arrays, sorting, and 2 coding problems."
    );

  }

  else if (subject.toLowerCase() === "maths") {

    setSuggestion(
      "Revise formulas and solve at least 10 numericals."
    );

  }

  else if (subject.toLowerCase() === "python") {

    setSuggestion(
      "Build one mini project and revise functions and OOP."
    );

  }

  else {

    setSuggestion(
      "Focus on revision and practice important concepts."
    );

  }

};
  const generateSchedule = () => {

  if (tasks.length === 0) {

    setSchedule("Add tasks first.");

    return;

  }

  let plan = "";

  tasks.forEach((task, index) => {

    plan += `Day ${index + 1}: Study ${task.subject} for ${task.duration} hours. `;

  });

  setSchedule(plan);

};
  const deleteTask = async (id) => {

  try {

    await axios.delete(
      `http://localhost:5000/tasks/${id}`
    );

    fetchTasks();

  } catch (error) {

    console.log(error);

  }

};
  return (

    <div className="container mt-5">

      <h1>FocusFlow Dashboard</h1>
      <p>
      AI-powered productivity tracker for students
      using MERN stack.
      </p>
      <div className="row my-4">

  <div className="col-md-4">
    <div className="card p-3 shadow">
      <h4>Total Tasks</h4>
      <h2>{totalTasks}</h2>
    </div>
  </div>

  <div className="col-md-4">
    <div className="card p-3 shadow">
      <h4>Total Study Hours</h4>
      <h2>{totalHours}</h2>
    </div>
  </div>
  <div className="col-md-4">
    <div className="card p-3 shadow">
      <h4>Productivity</h4>
      <h2>{progress}%</h2>
    </div>
  </div>

</div>
      <h4 className="text-success">
  🔥 Study Streak: {streak} Days
      </h4>

      <input
        type="text"
        className="form-control my-2"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <input
        type="number"
        className="form-control my-2"
        placeholder="Duration"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <div className="my-2">

  <button
    className="btn btn-primary me-2"
    onClick={addTask}
  >
    Add Task
  </button>

  <button
    className="btn btn-success"
    onClick={getSuggestion}
  >
    Get AI Suggestion
    <button
  className="btn btn-warning ms-2"
  onClick={generateSchedule}
>
  Generate Schedule
</button>
  </button>

</div>
      {
  suggestion && (

    <div className="alert alert-info">

      <strong>AI Suggestion:</strong>
      <p>{suggestion}</p>

    </div>

  )
}
    {
  schedule && (

    <div className="alert alert-warning">

      <strong>Smart Study Plan:</strong>

      <p>{schedule}</p>

    </div>

  )
} 
      

      <hr />
      <h5>Weekly Progress</h5>

<div className="progress my-3">

  <div
    className="progress-bar"
    role="progressbar"
    style={{ width: `${progress}%` }}
  >

    {progress}%

  </div>

</div>

      <h3>Your Tasks</h3>

      {
        tasks.map((task, index) => (

          <div
            key={index}
            className="card p-3 my-2"
          >

            <h5>{task.subject}</h5>

            <p>{task.duration} Hours</p>
            <button
            className="btn btn-danger"
            onClick={() => deleteTask(task._id)}
>
            Delete
</button>

          </div>

        ))
      }
    
<footer className="text-center mt-5">
  <p>Developed by Ankita Suryavanshi</p>
</footer>

</div>

  );

}

    


export default Dashboard;