const express = require("express");
let mockdata = require("./MOCK_DATA.json")
const app = express();
const fs = require("fs");
// const { json } = require("stream/consumers");
const port = 1000;
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use((req, res, next) => {
    fs.appendFile("./log.txt", `req recieved at ${req.path} ${new Date().toISOString()} ${req.method} ${req.ip}\n`, (err) => { if (err) { console.error("error 404") } })
    console.log("hello i am your first middle ware")
    next();
})
app.get("/users", (req, res) => {
    return res.json(mockdata);
})
//there we are performing multiple things on single route so we use route method
app.route("/users/:id")
    .get((req, res) => {
        res.setHeader("X-MyName", "Gourav gaba");
        const id = Number(req.params.id);
        const user = mockdata.find((user) => user.id === id)
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(user);
    })
    .patch((req, res) => {
        const id = Number(req.params.id);
        const user = mockdata.find((u) => u.id === id);
        Object.assign(user, req.body);
        fs.writeFile("./MOCK_DATA.json", JSON.stringify(mockdata), (err, data) => {
            if (err) {
                return res.status(404).end("404 error")
            }
            return res.json(`the user is updated ${req.body}`)
        })

    })
    .delete((req, res) => {
        const id = Number(req.params.id);
        const user = mockdata.filter((u) => u.id != id)
        mockdata = user;
        fs.writeFile("./MOCK_DATA.json", JSON.stringify(mockdata), (err, data) => {
            if (err) {
                return res.end("404 error")
            }
            return res.end(`the given id is deleted ${id}`)
        })
    })

// app.get("/users/:id", (req, res) => {
//     const id = Number(req.params.id);
//     const user = mockdata.find((user) => user.id === id)
//     res.json(user);
// })
app.post("/users", (req, res) => {
    console.log(req.body);
    const body = req.body;
    mockdata.push({ ...body, id: mockdata.length + 1 });
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(mockdata), (err, data) => {
        if (err) {
            return res.end("error 404")
        }
        return res.status(201).end(`the data is successfully written to id ${mockdata.length}`)

    })

})
// app.put("/users/:id", (req, res) => {
//     return res.json({
//         status: "pending"
//     })
// })
// app.patch("/users/:id", (req, res) => {
//     return res.json({
//         status: "pending"
//     })
// })
app.listen(port, () => console.log(`the server is started on port ${port}`))
