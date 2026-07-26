export function validateContact(req, res, next) {
  const { name, email, phone, message } = req.body;
  const errors = [];

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    errors.push("Name is required (min 2 characters)");
  }
  if (!email || typeof email !== "string" || !email.includes("@")) {
    errors.push("A valid email is required");
  }
  if (!phone || typeof phone !== "string" || phone.trim().length < 5) {
    errors.push("Phone number is required");
  }
  if (!message || typeof message !== "string" || message.trim().length < 10) {
    errors.push("Message is required (min 10 characters)");
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: "Validation failed", details: errors });
  }

  next();
}

export function validateLogin(req, res, next) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  next();
}

export function validateStatusUpdate(req, res, next) {
  const validStatuses = ["New", "In Progress", "Resolved", "Archived"];
  const { status } = req.body;

  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({
      error: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
    });
  }

  next();
}
