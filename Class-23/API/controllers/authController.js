const User = require("../models/User")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.signUp = async (req,res)=>{
    try{
        const {email, password} = req.body
        const salt = await bcrypt.genSalt(10);
        const hashedpassword = await bcrypt.hash(password,salt)
        let user = await User.findOne({email});
        if(user){
            return res.status(400).json({message:'User already exist'})
        }
        user = new User({email,password:hashedpassword })
        await user.save()
        res.json({message:'Sigup Successfully', user})
    }catch(err){
        console.log(err);
        
        res.status(500).json({error:err.message})
    }
}


// login
exports.login = async(req,res)=>{
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(401).json({message:'user doesnot exits '})
        }
        const ismatched = await bcrypt.compare(password,user.password)
        if(!ismatched){
            return res.status(400).json({message:"Invalid password "})
        }
        const accessToken = jwt.sign(
            {id:user.id,
                role:user.role
            },
            process.env.JWT_SECRET,
            {expiresIn:"1m"}

        );
        // creating refresh token 
        const refreshToken = jwt.sign({
            id:user.id
        },  
        process.env.REFRESH_SECRET,
        {expiresIn:"7d"}
        )
        // saving refresh token
        user.refreshToken = refreshToken
        await user.save()
        res.json({message:'login successful', user,accessToken,refreshToken})
    }catch(err){
        res.status(500).json({error:err.message})
    }
}

// refresh Token controller
exports.refreshToken = async(req, res) =>{
    const {token} = req.body;
    if(!token){
        return res.status(401).json({message:"No Refresh Token"})
    }
    try{
        const decoded = jwt.verify(token, process.env.REFRESH_SECRET);
        const user = await User.findById(decoded.id)
        if(!user || user.refreshToken !== token){
            return res.status(403).json({message:"Invalid refresh Token"})
        }
        // creating new token
        const newAccessToken = jwt.sign(
            {id:user.id, role:user.role},
            process.env.JWT_SECRET,
            {expiresIn:"1m"}
        );
        res.json({accessToken:newAccessToken})
    }catch(err){
        res.status(401).json({message:"Invalid or Expire refresh Token"})
    }
}
// logout
exports.logout = async(req,res)=>{
    const user = await User.findById(req.user.id);
    user.refreshToken = null
    await user.save()
    res.json({message:"Logged out"})
}
//
exports.getProfile = async(req, res)=>{
    res.json({message:"User Profile", user:req.user})
}
exports.roleCheck = async(req, res)=>{
    res.json({message:"Admin Dashobard"})
}



//  change password
exports.changePassword = async (req,res) =>{
    try{
        const {oldPassword, newPassword} = req.body;

        // get user
        const user = await User.findById(req.user.id);
        if(!user){
            return res.status(404).json({message:"User not found"})
        }

        // comparing old password with new password
        const isMatch  = await bcrypt.compare(oldPassword,user.password);
        if(!isMatch){
            return  res.status(400).json({message:"old password is incorrect"})
        }

        //validation of the password
        if(!newPassword || newPassword.length < 6){
            return res.status(400).json({message:"password must be atlest 6 characters"})
        }
        // hashing the password
        const salt = await bcrypt.genSalt(10)
        const hashedpassword = await bcrypt.hash(newPassword, salt)


        // updating the password
        user.password = hashedpassword;
        await user.save();
        res.json({message:"Password change successfully"})

    }catch{ 
        res.status(500).json({error:err.message})
    }
}


// Refresh Token

