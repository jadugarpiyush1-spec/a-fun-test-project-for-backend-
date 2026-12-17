// npm init karne se ek naya project apne hisaab se intiliaze karta hai
// npm init -y = Start your Node.js project by creating its configuration file.

npm install = Install the libraries your project needs.

// hum scripts mai naye commands likh sakte hai
// pehle node index.js
// karna padta tha in order to run the index.js file 
// lekin ab after creation of scripts "start":"node index.js"
// we need to just run npm run start 
// to get the exact same output

// now install express
// express is used to data communication 
// between computer and a server
// so, 
// using get and send requests 
// we are able to do the things work in our favours 

// using command npm install express

// ohh mtlb the local host is active only at the time when we are listening at that given port itself 
// if it is not listening then you will not get the desired routing functionality

//Port 3000 isn’t a backup. It’s the default: process.env.PORT || 3000 means “use the PORT value from .env if set; otherwise use 3000.”

Since your .env sets PORT=3001, the app uses 3001. If you remove that setting, it will try 3000—but it won’t automatically switch ports if 3000 is already occupied.

# a-fun-test-project-for-backend-
