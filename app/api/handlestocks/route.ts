export default function handlestocks(req:Request){
    try{
        const data = req.body;
        console.log(data)
        Response.json({success: true, data});
    }
    catch(err){
        Response.json({success: false, message:"Error"})
    }
}