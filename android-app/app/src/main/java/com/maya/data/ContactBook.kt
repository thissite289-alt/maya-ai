package com.maya.data

import android.content.Context
import android.provider.ContactsContract

/**
 * Phase 6 — আসল Contact Book থেকে নাম্বার খোঁজা (আগে শুধু ৫টা hardcoded নাম ছিল)।
 * নাম্বার দেওয়া থাকলে সেটাই ফেরত দেয়; নাম দেওয়া থাকলে phone book-এ খোঁজে।
 */
object ContactBook {

    fun resolveNumber(context: Context, nameOrNumber: String): String {
        val digits = nameOrNumber.replace(Regex("[^0-9+]"), "")
        if (digits.length >= 6) return digits
        return try {
            val uri = ContactsContract.CommonDataKinds.Phone.CONTENT_URI
            val projection = arrayOf(ContactsContract.CommonDataKinds.Phone.NUMBER)
            val nm = nameOrNumber.trim()
            context.contentResolver.query(
                uri, projection,
                "${ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME} LIKE ?",
                arrayOf("%$nm%"), null
            )?.use { cursor ->
                if (cursor.moveToFirst()) cursor.getString(0) ?: nm else nm
            } ?: nm
        } catch (_: Exception) {
            nameOrNumber
        }
    }
}
