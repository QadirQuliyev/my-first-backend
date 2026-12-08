const express = require("express");
const app = express();
const songs = [
    "My Way",
    "Fly Me to the Moon",
    "Strangers in the Night",
    "That's Life",
    "New York, New York",
    "The Way You Look Tonight",
    "Come Fly with Me",
    "I've Got You Under My Skin",
    "Summer Wind",
    "My Funny Valentine",
    "Come Dance with Me",
    "Love and Marriage",
    "Witchcraft",
    "All the Way",
    "Night and Day",
    "Young at Heart",
    "Learnin' the Blues",
    "The Lady Is a Tramp",
    "It Was a Very Good Year",
    "I've Got the World on a String"
];
app.get("/", function (req, res) {
    const index = Math.floor(Math.random() * songs.length);
    res.send(songs[index]);
});
app.get("/birth_date", function (req, res) {
    res.send("December 12, 1915");
});
app.get("/birth_city", function (req, res) {
    res.send("Hoboken, New Jersey");
});
app.get("/wives", function (req, res) {
    res.send("Nancy Barbato, Ava Gardner, Mia Farrow, Barbara Marx");
});
app.get("/picture", function (req, res) {
    res.redirect("https://en.wikipedia.org/wiki/Frank_Sinatra#/media/File:Frank_Sinatra2,_Pal_Joey.jpg");
});
app.get("/public", function (req, res) {
    res.send("Everybody can see this page");
});
app.get("/protected", function (req, res) {
    const gelenGiris = req.get("Authorization");
    const duzgunGiris = "Basic " + Buffer.from("admin:admin").toString("base64");

    if (gelenGiris === duzgunGiris) {
        return res.send("Welcome, authenticated client");
    }

    res.set("WWW-Authenticate", 'Basic realm="Restricted Area"');
    res.status(401).send("Not authorized");
});
app.listen(8080, "0.0.0.0");