//The url module provides utilities for URL resolution and parsing.

const url = require('url');


//url.parse() : Parses a URL into its components.
const parseURL = url.parse('http://example.com/path?name=John');
console.log(parseURL.query);


//url.format() : Formats a URL object into a URL string
const formattedURL = url.format({
    protocol: 'http',
    hostname: 'example.com',
    pathname: '/path',
    query: {name: 'John'}
});
console.log(formattedURL);

