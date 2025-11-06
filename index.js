//enkel express server som exponerar en API endpoint /api/students
//den returnerar json med en lista av studerande
//frontend hämtar detta via fetch metod

import express from 'express'; //importera express biblioteket
const app = express(); //skapa en express applikation

//vår databas är nu hårdkodad array
const students = [
    { id: 1, firstName: 'Anna', lastName: 'Svensson', email: 'anna@example.com' },
  { id: 2, firstName: 'Bo',   lastName: 'Åkesson',  email: 'bo@example.com'   },
  { id: 3, firstName: 'Chen', lastName: 'Li',       email: 'chen@example.com' },
];

//GET /api/students -> skicka tillbaka listan som json
app.get('/api/students', (req, res) => {
    res.json(students);  //express sätter content-type: application/json
});

//starta servern på port 5000
const PORT =5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
