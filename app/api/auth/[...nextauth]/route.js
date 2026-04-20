import NextAuth from 'next-auth'
//import AppleProvider from 'next-auth/providers/apple'
//import FacebookProvider from 'next-auth/providers/facebook'
//import GoogleProvider from 'next-auth/providers/google'
//import EmailProvider from 'next-auth/providers/email'
import GitHubProvider from 'next-auth/providers/github'
import connectDb from "@/db/connectDb";
import User from "@/models/User";
import Payment from "@/models/Payment";



export const authoptions = NextAuth({
  providers: [
    // OAuth authentication providers...
    GitHubProvider({
    clientId: process.env.GITHUB_ID,
    clientSecret: process.env.GITHUB_SECRET
    }),
   //AppleProvider({
   // clientId: process.env.APPLE_ID,
  // clientSecret: process.env.APPLE_SECRET
 // }),
 //FacebookProvider({
 // clientId: process.env.FACEBOOK_ID,
 // clientSecret: process.env.FACEBOOK_SECRET
 // }),
 //GoogleProvider({
 // clientId: process.env.GOOGLE_ID,
 // clientSecret: process.env.GOOGLE_SECRET
 // }),
 // Passwordless / email sign in
 //EmailProvider({
 // server: process.env.MAIL_SERVER,
 // from: 'NextAuth.js <no-reply@example.com>'
 // }),
  ],
   callbacks:{
    async signIn({user, account, profile, email, credentials}){
      if (account.provider == "github"){
       try {
         await connectDb()
         // GitHub users can have private emails — use profile.login as fallback
         const userEmail = user.email || `${profile.login}@github.com`
         const username = userEmail.split("@")[0]

         const currentuser = await User.findOne({email: userEmail})
         if (!currentuser){
           const newUser = await User.create({
             email: userEmail,
             username: username,
           })
           user.name = newUser.username
         } else {
           user.name = currentuser.username
         }
        } catch(err) {
          console.error('signIn callback error:', err.message)
          // Allow login even if DB fails — fix DB credentials to persist user data
          return true
        }
        return true
      }
      return true  
    },
    async session ({ session, user, token }) {
      try {
        await connectDb()
        const dbUser = await User.findOne({email: session.user.email})
        if (dbUser) {
          session.user.name = dbUser.username
          session.user.username = dbUser.username
        }
      } catch(err) {
        console.error('session callback error:', err.message)
        // Return session as-is if DB lookup fails
      }
      return session
    }
   }




})

export {authoptions as GET, authoptions as POST}

