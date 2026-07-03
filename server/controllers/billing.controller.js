import { PLANS } from "../config/plan.js"
import stripe from "../config/stripe.js"

export const billing=async (req,res)=>{//through this we can see stripe page
try {
    const {planType}=req.body
    const userId=req.user._id//middleware isauth
    const plan=PLANS[planType]
    if(!plan || plan.price==0){
        return res.status(400).json({message:"invalid paid plan"})
    }
   const session=await stripe.checkout.sessions.create({//stripe ka session create karte hai 
    mode:"payment",
    payment_method_types:["card"],
    line_items:[
      {
        price_data:{//through this we can see stripe page
            currency:"inr",
            product_data:{
              name:`Genweb.ai ${planType.toUpperCase()} plan`  
            },
            unit_amount:plan.price*100
        },
        quantity:1
      }  
    ],

    metadata:{//to send data to webhook of stripe
        userId:userId.toString(),
        credits:plan.credits,
        plan:plan.plan
    },
    success_url:`${process.env.FRONTEND_URL}/`, //after payment done successfully redirect to success_url
    cancel_url:`${process.env.FRONTEND_URL}/pricing`  //after payment falis redirect to pricing page

   })

   return res.status(200).json({
    sessionUrl:session.url //so when we navigate on this url in frontend then stripe page opens consisting of session details or data provided above 
   })


} catch (error) {
    console.log(error)
    return res.status(500).json({message:`billing error: ${error}`})
}
}