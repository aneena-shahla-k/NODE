// The DNS (Domain Name System) module in Node.js provides utilities for porforming DNS lookups and name resolution . It allows you to resolve 
// domain names into IP addressess and vice versa, enabling application to work seamlessly with network resources.

const dns = require('dns');


//1. Domain Name Resolution: Resolves domain names to IP addressess or other records (A, AAAA, MX, etc).
//2. Reverse DNS Lookup: Convert IP addresses to domain names.
//3. Custom DNS Servers: Set and use custom DNS servers.

dns.lookup('example.com', (err, address, family) => {
    if(err){
        console.error("Error", err);
        return;
    }
    console.log(`Address: ${address}, Family :IPv${family}`);
});