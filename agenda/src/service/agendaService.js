import Agenda from "../model/Agenda.js";
import {Op} from "sequelize";

export async function listarAgendas(tituloParaFiltro=null) {
    let agendas = await Agenda.findAll({
        where:{
            titulo:{[Op.like]:tituloParaFiltro+"%"},

            data:{[Op.gt]:"2026-06-01T00:00:00.000Z",[Op.lt]:"2026-06-01T24:00:00.000Z"}
        }
        });
    return agendas;
}
export async function listarAgendaPorId(id) {
    let agenda = await Agenda.findByPk(id);
    return agenda;
}
//{titulo, descricao, data, duracao }
export async function cadastrarAgenda(titulo, descricao, data, duracao ) {
    if(!titulo||typeof(titulo)!="string"||titulo.length == 0||titulo.length>100) {
        throw new Error("Titulo é obrigatório e deve conter entre 1 e 100 caracteres");
    }
    if(!Number.isInteger(duracao)||duracao<=0) {
        throw new Error("Duração deve ser um número inteiro positivo");
    }
    let agenda=  await Agenda.create({
        titulo:titulo,
        descricao:descricao,
        data:data,
        duracao:duracao
    });
    console.log(agenda);
    //console.log(agenda.toJSON());
    return agenda;
}

export async function  apagarAgenda(id) {
    let agenda = await Agenda.findByPk(id);
    if(agenda) {
        agenda.destroy();
    } else {
        throw new Error("Elemento não encontrato");
        
    }
}

export async function alterarAgenda(id, titulo, descricao, data,  duracao ) {
    let agenda = await Agenda.findByPk(id);
    if(agenda) {
        await agenda.update({
            titulo:titulo,
            data:data, // 
            descricao:descricao,// descricao:descricao
            duracao:duracao
        });
    } else {
        throw new Error("Elemento não encontrato");
        
    }
    
}