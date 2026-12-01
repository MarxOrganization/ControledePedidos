import { Pedido } from "../types/pedidos.js"

export async function listar(): Promise<Pedido[]> {
    const res = await fetch(`http://localhost:3333/pedido`)

    if(!res.ok) {
        throw new Error("Falha ao buscar dados do servidor")
    }
    return res.json()
}
