var express = require('express');
var router = express.Router();
let userModel = require("../schemas/users");

/* GET all users */
router.get('/', async function (req, res, next) {
  try {
    let result = await userModel.findMany({
      include: { role: true }
    });
    res.send({ success: true, data: result });
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
});

/* POST: Create a new user */
router.post("/", async function (req, res, next) {
  try {
    const { username, password, email, fullName, avatarUrl, roleId } = req.body;
    const result = await userModel.create({
      data: {
        username,
        password,
        email,
        fullName,
        avatarUrl,
        roleId: parseInt(roleId)
      }
    });
    res.status(201).send({ success: true, data: result });
  } catch (error) {
    res.status(400).send({ success: false, message: error.message });
  }
});

/* POST: Enable user status */
router.post("/enable", async function (req, res, next) {
  try {
    const { email, username } = req.body;
    const result = await userModel.updateMany({
      where: { email, username },
      data: { status: true }
    });

    if (result.count > 0) {
      res.send({ success: true, message: `Đã kích hoạt ${result.count} người dùng`, count: result.count });
    } else {
      res.status(404).send({ success: false, message: "Không tìm thấy người dùng phù hợp" });
    }
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
});

/* POST: Disable user status */
router.post("/disable", async function (req, res, next) {
  try {
    const { email, username } = req.body;
    const result = await userModel.updateMany({
      where: { email, username },
      data: { status: false }
    });

    if (result.count > 0) {
      res.send({ success: true, message: `Đã vô hiệu hóa ${result.count} người dùng`, count: result.count });
    } else {
      res.status(404).send({ success: false, message: "Không tìm thấy người dùng phù hợp" });
    }
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
});

/* PUT: Update a user by ID */
router.put("/:id", async function (req, res, next) {
  try {
    const id = parseInt(req.params.id);
    const data = req.body;

    // Đảm bảo roleId là kiểu số nếu có truyền lên
    if (data.roleId) data.roleId = parseInt(data.roleId);

    const result = await userModel.update({
      where: { id: id },
      data: data
    });
    res.send({ success: true, message: "User updated successfully", data: result });
  } catch (error) {
    res.status(400).send({ success: false, message: error.message });
  }
});

/* DELETE: Delete a user by ID */
router.delete("/:id", async function (req, res, next) {
  try {
    let id = parseInt(req.params.id);
    const result = await userModel.delete({
      where: { id: id }
    });
    res.send({ success: true, message: "User deleted successfully", data: result });
  } catch (error) {
    res.status(400).send({ success: false, message: error.message });
  }
});

module.exports = router;
