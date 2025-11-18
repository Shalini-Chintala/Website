body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f4f4f4;
  color: #333;
  scroll-behavior: smooth;
}

.container {
  width: 90%;
  max-width: 960px;
  margin: auto;
  padding: 20px;
}

header {
  background: linear-gradient(135deg, #2c3e50, #34495e);
  color: #fff;
  padding: 30px 0;
  text-align: center;
  animation: fadeIn 1.5s ease-in;
}

header h1 {
  margin: 0;
  font-size: 2.5rem;
}

header p {
  font-size: 1.1rem;
  margin-top: 10px;
}

nav a {
  color: #fff;
  margin: 0 15px;
  text-decoration: none;
  font-weight: bold;
}

nav a:hover {
  text-decoration: underline;
}

section {
  background: #fff;
  margin: 20px 0;
  padding: 20px;
  border-radius: 6px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  animation: fadeInUp 0.6s ease-in;
}

.project h3,
.job h3 {
  margin-top: 0;
  color: #2c3e50;
}

ul {
  padding-left: 20px;
}

footer {
  text-align: center;
  background: #ddd;
  padding: 10px;
  font-size: 0.9rem;
  color: #333;
  margin-top: 40px;
  border-top: 1px solid #ccc;
}

.btn {
  display: inline-block;
  padding: 10px 15px;
  background-color: #2c3e50;
  color: #fff;
  border-radius: 4px;
  text-decoration: none;
  margin-top: 10px;
}

.btn:hover {
  background-color: #1a252f;
}

iframe {
  border: none;
  border-radius: 6px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
