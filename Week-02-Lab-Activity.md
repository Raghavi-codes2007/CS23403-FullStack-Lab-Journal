# WEEK 02 – Study and Installation of Full Stack Development Technologies

## Experiment 2A – Study of Node.js, Angular, MongoDB and React

### Aim
Study of Node.js, Angular, MongoDB and React and their role in Full Stack Development.

### Technologies Studied
8
**1. Node.js**

Node.js is a JavaScript runtime environment which can be used to run JavaScript code outside browser. It is primarily used for backend development.

**2. Angular**

Angular is a frontend web development framework created by Google. It uses TypeScript and is used to build dynamic web applications.

**3. MongoDB**

MongoDB is a NoSQL database used to store information in flexible, document-based formats.

**4. React**

React is a JavaScript library created by Meta. It is used to build interactive user interfaces.

### Comparison

| Technology | Purpose |
|---|---|
| Node.js | Backend Development |
| Angular | Frontend Development |
| MongoDB | Database Management |
| React | User Interface Development |

### Result
The above mentioned four technologies have been studied and their features and use in Full Stack Development have been learnt.

---

## Experiment 2B – Installation and Verification of Development Tools

#8## Aim
Installation and verification of Node.js, Angular CLI, MongoDB and React development tools on a Windows system.

### Software Requirements
- Windows 10/11
- Node.js and npm
- Angular CLI
- MongoDB Community Server
- MongoDB Shell
- React with Vite
- Command Prompt

### Installation and Execution

#### 1. Node.js and npm

I downloaded and installed Node.js from its official website. npm was also installed along with Node.js.

I opened Command Prompt and verified their versions using the following commands:

```cmd
node -v
npm -v
```

**Output:**

```text
v26.15.0
11.21.3
```

Node.js and npm have been installed successfully.

#### 2. Angular CLI
8
I installed Angular CLI globally using npm.

**Command:**

```cmd
npm install -g @angular/cli
```

Installation was successful.

**Output:**

```text
added 99 packages in 41s
```

I verified the installation using the following command:

```cmd
ng version
```

**Verified details:**

```text
Angular CLI: 22.3.1
Node.js: 26.15.0
Package Manager: npm 11.21.3
Operating System: win32 x64
```

Angular CLI has been installed and verified successfully.

#### 3. MongoDB Community Server

I downloaded and installed MongoDB Community Server for Windows.

After the installation, I added its `bin` folder to the cur8rent Command Prompt PATH.

**Command:**

```cmd
set PATH=%PATH%;C:\Program Files\MongoDB\Server\9.0\bin
```

Then, I checked its server version using:

```cmd
mongod                  The following command will start the Vite dev server:

```
npm run dev
  VITE v8.4.2    516ms

  Local: http://localhost:5173/
```

I then navigated to the above address to display the React app in Chrome.

Useful commands to run are summarized below:

| Command | Description |
|---|---|
| node -v | Display the installed version of Node |
| npm -v | Display the installed version of npm |
| npm install -g @angular/cli | Install the Angular CLI package globally |
| ng version | Display the version of the Angular CLI |
| set PATH=%PATH%;C:\Program Files\MongoDB\Server\9.0\bin | Append the bin folder of the MongoDB installation to the PATH for this session |
| mongod --version | Show the version of the MongoDB Server |
| mongosh --version | Show the version of the MongoDB Shell |
| npm run dev | Run the Vite dev server for the React app |

Having done this, I had successfuly installed and tes8t run Node, npm, the Angular CLI and MongoDB Community Server. I had also created a new React app using Vite and test run its dev server. I had attempted to install the MongoDB Shell but had not test run it.

Therefore, I had completed a study of the key technologies needed to undertake Full Stack Development and installed and test run the key development tools i.e. Node, Angular CLI, MongoDB and React (with Vite).
