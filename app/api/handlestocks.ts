export default function handlestocks(req:any,res:any){
    if(req.method == 'POST'){
        const data = req.body;
        console.log(data)
        res.status(200).json({success: true, data});
    }
    else{
        res.status(405).json({success: false, message:"Method not allowed"})
    }
}