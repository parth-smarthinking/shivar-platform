# Walkthrough: one complete deal

This guide takes you through the app as each user, in about 10 minutes. It uses demo data, so you cannot break anything.

## Before you start

1. Open http://localhost:3000 (or the app on the phone).
2. Press **English** or **मराठी** at the top to choose the language.
3. To start fresh, press **↺ Reset demo**. It can take up to half a minute on a slow computer. It removes everything you added.

**To change user:** press the button with the person's name (or "Visitor") at the top, pick a user, type **123456**, tick the terms box and press **Continue**.

The first time you sign in as each user, a short **How it works** card appears. **Got it** closes it. To see it again, open **Account** and press **How it works**.

## 1. Farmer lists produce (F01, Sunita Pawar)

1. After sign-in, a green bar says how many quotes are waiting. Skip it for now.
2. In **List produce**, press **What buyers want ↓** to see what buyers are looking for. Your own village comes first. **List this produce** fills in the crop and day for you. For this guide, choose **Tomato**, quantity **10**, day **Today**.
3. Press **Review and continue**, check the details, then **Publish**.
4. Note the lot number, for example L1132.
5. Close the box and press **My listings**. The lot shows **Listed → Quote received → Sold**, with only Listed marked.

## 2. Buyer sends a quote (B01, Shree Ganesh Traders)

1. On the **Buy** screen, press **Open lots ↓**.
2. Set Village to **Pimpali** and Crop to **Tomato**, and find your lot number.
3. Press **Send quote**. The rate starts at the farmer's asking price, or the market price if there is none. Change it if you like.
4. If the form shows **For my request**, keep the one it picked, or choose **+ New request**. If there is no matching request, the form adds one for you and says so.
5. Press **Send quote**.
6. Open **Offers** to see the quote you sent.

## 3. Farmer records the sale (F01)

1. Sign in as F01 again. The green bar now counts one more quote. Press **See quotes**.
2. Your new quote is at the top. **Compare** shows what the farmer keeps after costs. **Decline** closes the quote.
3. In real life, the farmer and buyer now agree the deal and hand over the goods outside the app.
4. Press **Record sale**. The quantity is filled in from the quote. Press **Confirm**.
5. You get a receipt. In **My listings** the lot now shows **Sold**, or **Partly sold** if some is left.

## 4. Gram Panchayat operator (O02, Swati Deshmukh)

1. **To do today** shows what is waiting. The buttons jump to each list.
2. **Buyer applications:** press **Approve**. **Reject** asks "Are you sure?" because it cannot be undone.
3. **Flagged lots:** press **Hide** and confirm. The lot leaves the village totals. **Restore** brings it back.
4. **Assist a farmer:** tick the consent box and press **Start assisted listing** to list produce in the farmer's name. Press **End assistance** when done.
5. **CSV** shows the village report, without names or phone numbers.

An operator cannot decide an application they submitted. Another operator (O01) must do it.

## 5. Admin (A01, Meera Joshi)

1. Every market should say **fresh**. The power button on Pune shows what happens when prices stop arriving.
2. **Send file again** shows that the same file never adds prices twice.
3. **Try a bad file** shows that a wrong price is set aside and not used.
4. **Role grants:** give a user a role in a village. A reason is required.
5. **Audit history** lists who did what.

## Good to know

- A quote is only an offer. It does not reserve the produce.
- The app does not handle payment, delivery or SMS.
- Buyers never see the farmer's name, and never see another buyer's quote.
- Farmers see what buyers are looking for, but not who is asking or their target price.
- People, quantities and prices are samples. The demo date is always 15 December 2026.
- On the phone app, each phone keeps its own data.
