import express from "express"

import { getTransactionsId, createTransactions, deleteTransactions, getSummaryTransactions } from "../controllers/transactionsController.js"

const router = express.Router()

router.get("/:userId", getTransactionsId)
router.post("/", createTransactions)
router.delete("/:id", deleteTransactions)
router.get("/summary/:userId", getSummaryTransactions)

export default router