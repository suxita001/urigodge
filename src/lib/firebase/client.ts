'use client'

import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore, initializeFirestore } from 'firebase/firestore'
import { firebaseConfig } from './config'

const fresh = getApps().length === 0
export const app = fresh ? initializeApp(firebaseConfig) : getApp()
export const auth = getAuth(app)
export const db = fresh ? initializeFirestore(app, { ignoreUndefinedProperties: true }) : getFirestore(app)
