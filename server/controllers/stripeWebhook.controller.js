import stripe from "../config/stripe.js";
import User from "../models/user.model.js";

export const stripeWebhook=async (req,res) => {//to verify the payment 
    const sig=req.headers["stripe-signature"] //automatic through header
    let event;
    try {
        event=stripe.webhooks.constructEvent(//webhook event for verifying the payment 
        req.body,//metadata passed here from stripe
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
        )
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"webhook error"})
    }

    if(event.type=="checkout.session.completed"){//this event type tells whether the payment is successfully done or not and if event.type=checkout.session.completed then payment is done and verified successfully by webhook so u can now increment the credits for user
const session=event.data.object
const userId=session.metadata.userId
const credits=Number(session.metadata.credits)
const plan=session.metadata.plan

await User.findByIdAndUpdate(userId,{
    $inc:{credits},//update the credits for user
    plan
})
    }

    return res.json({received:true})


}