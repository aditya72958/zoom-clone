import express from "express";
const router = express.Router();

router.get('/all', (req, res) => {
  res.send('All meetings fetched successfully');
});
router.post('/create', (req, res) => {
  res.send('Meeting created successfully');
});
router.delete("/:id",(req,res)=>{
    res.send("Meeting deleted successfully");
});

export default router;