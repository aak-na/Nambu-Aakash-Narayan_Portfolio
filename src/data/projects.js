// Import images here
// import project1 from '../assets/projects/project1.png';
import phishingImg from '../Phishing_detection_website.png'; // Example using your existing file
import Taskmanagersite from '../Task-Manager-site.png'; // Example using your existing file
import meetingschedular from '../smart-meeting-schedular.png'

export const projects = [
 {
  id: 1,
  title: "Phishing Website Detection",
  image: phishingImg,
  description: "A machine learning–powered web application for real-time phishing website detection using URL-based feature extraction.",
  problem: "Phishing websites increasingly exploit visual similarity to trusted platforms, making it challenging for users to identify threats without technical knowledge.",
  solution: "Implemented an end-to-end ML pipeline that analyzes URL characteristics and serves predictions through a Flask web interface, delivering fast and explainable results.",
  impact: "Enabled rapid identification of phishing websites with high reliability, reducing the risk of credential theft and unsafe browsing.",
  tech: ["Python", "Flask", "Scikit-learn", "HTML", "CSS", "JavaScript"],
  links: {
    github: "https://github.com/aak-na/Phishing-site-detection",
    live: "https://github.com/aak-na/Phishing-site-detection"
  },
  featured: true
},
  {
  id: 2,
  title: "Task Manager",
  image: Taskmanagersite, // Add your image import here
  description: "A modern task management web application for organizing projects, tasks, and workflows.",
  problem: "Managing tasks across multiple tools leads to poor visibility, missed deadlines, and reduced productivity.",
  solution: "Built an intuitive task management dashboard with project-based organization, real-time updates, and persistent state management.",
  impact: "Improved task organization and productivity with a clean UI and responsive interactions.",
  tech: ["React", "JavaScript", "HTML", "CSS"],
  links: {
    github: "https://github.com/aak-na/Task-Manager-Project",
    live: "https://aak-na.github.io/Task-Manager-Project/"
  },
  featured: true
},
{
  id: 3,
  title: "Smart Meeting Scheduler",
  image: meetingschedular,
  description: "A full-stack automation tool that schedules meetings, generates Google Meet links, syncs with Google Calendar, and sends email invitations automatically.",
  problem: "Coordinating meetings across calendars and communication channels often leads to delays, missed invitations, and manual errors.",
  solution: "Built an end-to-end meeting automation platform that collects user inputs via a web form, creates Google Meet sessions, syncs events to Google Calendar, and emails participants with secure meeting links.",
  impact: "Streamlined meeting coordination by automating scheduling and communication, improving efficiency and reducing human intervention.",
  tech: ["Angular", "Node.js", "Express", "Google Calendar API", "Google Meet API", "Nodemailer"],
  links: {
    github: "https://github.com/aak-na/Smart-Meet-Scheduler",
    live: "https://github.com/aak-na/Smart-Meet-Scheduler"
  },
  featured: true
}


];
