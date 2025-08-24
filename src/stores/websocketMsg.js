let ws = null;

export async function connect() {
    ws = new WebSocket("ws://localhost:8080/ws/chats")
    ws.onopen = () =>{
        console.log("WEBSOCKET_MSG OPEN")
    }
    ws.onmessage = (event)=>{
        console.log("WEBSOCKET_MSG data:", event.data)
    }
    ws.onclose = ()=>{
        console.log("WEBSOCKET_MSG CLOSE")
    }
    ws.onerror = (error)=>{
        console.log("WEBSOCKET_MSG error ", error);
    }
}

export async function disconnect(){
    if (ws!=null){
       ws.close()
    }
}
export async function send(message){
    if (ws && ws.readyState === WebSocket.OPEN){
        ws.send(String(message))
    }
}