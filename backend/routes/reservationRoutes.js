
const router = require("express").Router();
const controller = require("../controllers/reservationController");

router.post("/", controller.createReservation);
router.get("/", controller.getReservations);

module.exports = router;
