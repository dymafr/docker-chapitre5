const express = require('express');
const app = express();

app.get('/{*splat}', (req, res) => res.status(200).json('Hello World!2'));

app.listen(80);