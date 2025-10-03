const { asyncHandler } = require("../utils/asyncHandler");
const { apiResponse } = require("../utils/apiResponse");
const { customError } = require("../helpers/customError");
const orderModel = require("../models/order.model");
const cartModel = require("../models/cart.model");
const deliveryChargeModel = require("../models/deliveryCharge.model");
const { validateOrder } = require("../validation/order.validation");

// apply deliveryCharge method
const applyDeliveryCharge = async (dcId) => {
  try {
    const deliveryCharge = await deliveryChargeModel.findOne({ _id: dcId });
    if (!deliveryCharge)
      throw new customError(401, "Invalid delivery charge ID");
    return deliveryCharge;
  } catch (error) {
    throw new customError(401, "applyDeliveryCharge issues" + error);
  }
};

// create order
exports.createOrder = asyncHandler(async (req, res) => {
  const { user, guestId, shippingInfo, deliveryCharge, paymentMethod } =
    await validateOrder(req);

  // 1) find the user or guestId into cart model
  const query = user ? { user } : { guestid: guestId };
  const cart = await cartModel
    .findOne(query)
    .populate("items.product")
    .populate("items.variant")
    .populate("coupon");
  console.log(cart);

  //   applyDeliveryCharge()
});
