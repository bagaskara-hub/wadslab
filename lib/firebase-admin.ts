import admin from 'firebase-admin'

if(!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert({
            projectId: process.env.FIREBASE_PROJECT_id ,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL ,
            privateKey: process.env.FIREBASE_PRIVATE_KEY ,
        })
    })
}

export const adminAuth = admin.auth();