import express, { response } from "express"
import mysql from "mysql2"
import cors from "cors"
import { configDB } from "./configDB.js"

const db = mysql.createConnection(configDB)
const app = express()

app.use(cors())
app.use(express.json())

const port = 88

app.get("/", (req, resp)=>{
    resp.status(200).send("<h1>Tanulók v1.0.0</h1>")
})


app.get("/osztalyok", (req, resp)=>{
    const sql = "SELECT * FROM `osztalyok ORDER BY osztaly`"
    db.query(sql, (error, result)=>{
        if (error) {
            console.log(error);
            resp.status(500).json({error:"Adatbázis hiba!"})
        }else {
            resp.status(200).send(result)
        }
    })
})

app.get("/tanulok/:oaz", (req, resp)=>{
    
    const {oid} = req.params
    const sql = "SELECT * from tanulok inner join osztalyok on osztalyok.oaz=tanulok.oaz WHERE tanulok.oaz = ?;"
    
    const values = [oid]
    db.query(sql, values, (error, result)=>{
        if (error) {
            console.log(error);
            resp.status(500).json({error:"Adatbázis hiba!"})
        }else {
            resp.status(200).send(result)
        }
    })
})



app.post("/tanulok", (req, resp)=>{
    const {nev, nem, kor, kep, oaz} = req.body
    if (!nev || !nem || !kor || !kep || !oaz) {
        return resp.status(400).json({error:"Hibás paraméterek!"})
    }
    const sql = "INSERT INTO tanulok (nev, nem, kor, kep, oaz) VALUES (?,?,?,?,?);"
    const values = [nev, nem, kor, kep, oaz]
    db.query(sql, values, (error, result)=>{
        if (error) {
            console.log(error);
            resp.status(500).json({error:"Adatbázis hiba!"})
        }else {
            resp.status(201).send(result)
        }
    })
})

app.put("/tanulok/:taz", (req, resp)=>{
    const {taz} = req.params
    const {nev, nem, kor, kep, oaz} = req.body
    if (!nev || !nem || !kor || !kep || !oaz) {
        return resp.status(400).json({error:"Hibás paraméterek!"})
    }
    const sql = "UPDATE tanulok SET nev = ?, nem = ?, kor = ?, kep = ?, oaz = ? WHERE taz=?;"
    const values = [nev, nem, kor, kep, oaz,taz]
 db.query(sql, values, (error, result)=>{
        if (error) {
            console.log(error);
            resp.status(500).json({error:"Adatbázis hiba !!!"})
        }else if (result.affectedRows == 0) {
            resp.status(404).json({error:"Nem létező ID!"})
        }
        else {
            return resp.status(200).send(result)
        }
    })
})

app.delete("/tanulok/:id", (req, resp)=>{
    const {id} = req.params
    const sql = "DELETE FROM tanulok where taz = ?"
    const values = [id]
    db.query(sql, values, (error, result)=>{
        if (error) {
            console.log(error);
            resp.status(500).json({error:"Adatbázis hiba !!!"})
        }else if (result.affectedRows == 0) {
            resp.status(404).json({error:"Nem létező ID!"})
        }
        else {
            resp.status(200).send(result)
        }
    })
})

app.listen(port,()=>console.log(`A szerver hallgatózik a ${port} porton`))
