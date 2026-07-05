// The querystring module provides utilities for working with URL query strings

//querystring.stringify(): Converts an object into a query string.
const querystring = require('querystring');

const query = querystring.stringify({name: 'John', age: 30});
console.log(query);

//querystringstring.parse(): Converts a query into an object.
const query1 = querystring.parse("name=John&age=30");
console.log(query1);