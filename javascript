<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JavaScript Demo</title>
</head>
<body style="font-family: Arial; text-align: center; margin-top: 50px;">

  <h2>JavaScript Example</h2>
  <p id="message">Click the button to change this text.</p>
  <button onclick="changeText()">Click Me</button>
  <button onclick="showPopup()">Show Popup</button>

  <script>
    function changeText() {
      document.getElementById("message").innerHTML = "The text has been changed with JavaScript!";
    }

    function showPopup() {
      alert("Hello! This is a JavaScript popup message.");
    }
  </script>
</body>
</html>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JavaScript Demo</title>
</head>
<body style="font-family: Arial; text-align:center; margin-top:50px;">

  <h2>JavaScript Example</h2>
  <p id="msg">Click the button to change this text.</p>
  <button id="btnChange">Change Text</button>
  <button id="btnPopup">Show Popup</button>

  <script>
    // Change paragraph text
    document.getElementById("btnChange").addEventListener("click", function() {
      document.getElementById("msg").innerText = "✅ The text was changed using JavaScript!";
    });

    // Show popup
    document.getElementById("btnPopup").addEventListener("click", function() {
      alert("Hello! This is a popup message from JavaScript.");
    });
  </script>
</body>
</html>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JavaScript Demo</title>
</head>
<body style="font-family: Arial; text-align:center; margin-top:50px;">

  <h2>JavaScript Example</h2>
  <p id="text">This is the original text.</p>
  <button onclick="document.getElementById('text').innerText='✅ Text changed with JavaScript!'">
    Change Text
  </button>
  <button onclick="alert('Hello! This is a JavaScript popup.')">
    Show Popup
  </button>

</body>
</html>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JavaScript Demo</title>
</head>
<body style="font-family: Arial; text-align:center; margin-top:50px;">

  <h2>JavaScript Example</h2>
  <p id="msg">Click the button to change this text.</p>
  <button id="btnChange">Change Text</button>
  <button id="btnPopup">Show Popup</button>

  <script>
    // Change paragraph text
    document.getElementById("btnChange").addEventListener("click", function() {
      document.getElementById("msg").innerText = "✅ The text was changed using JavaScript!";
    });

    // Show popup
    document.getElementById("btnPopup").addEventListener("click", function() {
      alert("Hello! This is a popup message from JavaScript.");
    });
  </script>
</body>
</html>
