const User = require('../models/User');
const bcrypt = require("bcryptjs");
const auth = require("../auth");
const { errorHandler } = require("../auth");


// Check if Email Exists
module.exports.checkEmailExists = (req, res) => {

    if (req.body.email.includes("@")) {

        return User.find({ email: req.body.email })
            .then(result => {

                if (result.length > 0) {
                    return res.status(409).send({
                        message: "Duplicate email found"
                    });
                } else {
                    return res.status(200).send({
                        message: "No duplicate email found"
                    });
                }
            })
            .catch(error => errorHandler(error, req, res));

    } else {
        return res.status(400).send({
            error: "No Email Found"
        });
    }
};


// Register User
module.exports.registerUser = (req, res) => {

    if (!req.body.email.includes("@")) {
        return res.status(400).send({
            error: "Email invalid"
        });
    }

    else if (req.body.password.length < 8) {
        return res.status(400).send({
            error: "Password must be atleast 8 characters"
        });
    }

    let newUser = new User({
        email: req.body.email,
        password: bcrypt.hashSync(req.body.password, 10)
    });

    return newUser.save()
        .then(result => {
            return res.status(201).send({
                message: "Registered Successfully"
            });
        })
        .catch(error => errorHandler(error, req, res));
};


// Login User
module.exports.loginUser = (req, res) => {

    if (req.body.email.includes("@")) {

        return User.findOne({ email: req.body.email })
            .then(result => {

                if (result == null) {
                    return res.status(404).send({
                        error: "No Email Found"
                    });
                }

                const isPasswordCorrect = bcrypt.compareSync(
                    req.body.password,
                    result.password
                );

                if (isPasswordCorrect) {
                    return res.status(200).send({
                        access: auth.createAccessToken(result)
                    });
                } else {
                    return res.status(401).send({
                        error: "Email and password do not match"
                    });
                }
            })
            .catch(error => errorHandler(error, req, res));

    } else {
        return res.status(400).send({
            error: "Invalid Email"
        });
    }
};

module.exports.setAsAdmin = (req, res) => {

    return User.findByIdAndUpdate(
        req.params.userId,
        { isAdmin: true },
        { new: true }
    )
    .then(result => res.status(200).send(result))
    .catch(err => errorHandler(err, req, res));
}

module.exports.getProfile = (req, res) => {

    return User.findById(req.user.id)
        .then(user => {

            if (!user) {
                return res.status(404).send({ error: "User not found" });
            }

            const userObj = user.toObject();
            delete userObj.password;

            return res.status(200).send(userObj);
        })
        .catch(error => errorHandler(error, req, res));
};