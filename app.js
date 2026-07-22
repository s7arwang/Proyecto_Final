import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";

const app = express();
app.get("/peliculas", (req,res)=> {
    res.send("Estas son las peliculas que se mostraran ")
})
app.get("/dulceria", (req,res)=> {
    res.send("aqui se mostraran los productos de dulceria")
})

app.get("/tareas", (req,res)=> {
    res.send("aqui te saldran las tareas pendientes")
})

app.get("/horarios", (req,res)=> {
    res.send("aqui te saaldran tus horarios")
})

app.get("/asistencias", (req,res)=> {
    res.send("aqui se mostraran tus asistencias")
})

app.get("/alumnos", (req,res)=> {
    res.send("aqui se mostrara el estdo de los alumnos")
})

app.listen(4000, ()=> {
    console.log("Escuchando al servidor bien")
})