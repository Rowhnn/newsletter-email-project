const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
const https = require("https");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/signup.html");
});

app.post("/", (req, res) => {
  const firstName = req.body.fname;
  const lastName = req.body.lname;
  const email = req.body.email;

  console.log(firstName, lastName, email);
  const data = {
    members: [
      {
        email_address: email,
        status: "subscribed",
        merge_fields: {
          FNAME: firstName,
          LNAME: lastName,
        },
      },
    ],
  };
  const jsonData = JSON.stringify(data);
  require("dotenv").config();

  const url = process.env.MAILCHIMP_URL;

  const options = {
    method: "POST",
    auth: process.env.MAILCHIMP_AUTH,
  };

  const request = https.request(url, options, function (response) {
    response.on("data", function (data) {
      if (response.statusCode == 200) {
        res.sendFile(__dirname + "/public/success.html");
      } else {
        res.sendFile(__dirname + "/public/failure.html");
      }
      console.log(JSON.parse(data));
    });
  });

  request.write(jsonData);
  request.end();
});

app.listen(port, () => {
  console.log(`app is running at port ${port}.`);
});
