<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My First Website</title>

  <!-- CSS: this controls how the page looks -->
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: Arial, Helvetica, sans-serif;
      line-height: 1.6;
      color: #333;
      background-color: #f5f5f5;
    }

    header {
      background-color: #2c3e50;
      color: white;
      padding: 20px;
      text-align: center;
    }

    nav {
      margin-top: 10px;
    }

    nav a {
      color: white;
      text-decoration: none;
      margin: 0 15px;
    }

    nav a:hover {
      text-decoration: underline;
    }

    main {
      max-width: 800px;
      margin: 30px auto;
      padding: 0 20px;
    }

    section {
      background-color: white;
      padding: 20px;
      margin-bottom: 20px;
      border-radius: 8px;
    }

    h2 {
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .button {
      display: inline-block;
      margin-top: 10px;
      padding: 10px 20px;
      background-color: #2c3e50;
      color: white;
      text-decoration: none;
      border-radius: 5px;
    }

    .button:hover {
      background-color: #1a252f;
    }

    footer {
      text-align: center;
      padding: 15px;
      color: #777;
    }
  </style>
</head>
<body>

  <!-- HEADER -->
  <header>
    <h1>Welcome to My Website</h1>
    <nav>
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <!-- MAIN CONTENT -->
  <main>

    <section id="about">
      <h2>About Me</h2>
      <p>Hi! This is my first website. Write a few sentences about yourself here.</p>
    </section>

    <section id="projects">
      <h2>My Projects</h2>
      <ul>
        <li>Project one</li>
        <li>Project two</li>
        <li>Project three</li>
      </ul>
    </section>

    <section id="contact">
      <h2>Contact</h2>
      <p>Want to get in touch? Send me an email.</p>
      <a class="button" href="mailto:youremail@example.com">Email Me</a>
    </section>

  </main>

  <!-- FOOTER -->
  <footer>
    <p>&copy; 2026 My Website</p>
  </footer>

</body>
</html>