import { Router } from "express";
import * as agendaService from "../service/agendaService.js";
const rotas = Router();
rotas.get("/", async (req,res)=>{
    let tituloParaFiltro = req.query.titulo;
    let retorno = await agendaService.listarAgendas(tituloParaFiltro);
    res.json(retorno);

});
rotas.get("/:id", async (req,res)=>{
    let id = req.params.id;
    let retorno = await agendaService.listarAgendaPorId(id);
    res.json(retorno);
});

rotas.post("/", async (req,res)=>{
    try {
        let agendaVindaDoFront = req.body;
        let agendaGeradaNoBanco = await agendaService.cadastrarAgenda(
                agendaVindaDoFront.titulo, 
                agendaVindaDoFront.descricao,
                agendaVindaDoFront.data,
                agendaVindaDoFront.duracao
            );
        res.status(200);
        res.json(agendaGeradaNoBanco);
    } catch (erro) {
        res.status(400);
        res.json({mensagem:erro.message});
    }


} );

rotas.delete("/:id", async (req,res)=>{
    let id =req.params.id;
    await agendaService.apagarAgenda(id);
    res.sendStatus(204);
    
} )

rotas.put("/:id",async  (req, res)=>{
    let id = req.params.id;
    let dadosParaAtualizar = req.body;
    await agendaService.alterarAgenda(
                    id,
                    dadosParaAtualizar.titulo,
                    dadosParaAtualizar.descricao,
                    dadosParaAtualizar.data,
                    dadosParaAtualizar.duracao
                );
    res.sendStatus(204);
} )
export default rotas; 