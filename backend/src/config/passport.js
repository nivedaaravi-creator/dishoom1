const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Check if user already exists by googleId
        let user = await User.findOne({ googleId: profile.id });

        if (user) {
          return done(null, user);
        }

        // Check if email already registered locally
        const email =
          profile.emails && profile.emails[0]
            ? profile.emails[0].value
            : null;

        if (email) {
          user = await User.findOne({ email });
          if (user) {
            // Link Google account to existing local account
            user.googleId = profile.id;
            user.provider = 'google';
            if (!user.avatar && profile.photos && profile.photos[0]) {
              user.avatar = profile.photos[0].value;
            }
            await user.save();
            return done(null, user);
          }
        }

        // Create new user from Google profile
        const newUser = new User({
          name: profile.displayName || 'Google User',
          email: email || `google_${profile.id}@noemail.com`,
          password: null,
          provider: 'google',
          googleId: profile.id,
          avatar:
            profile.photos && profile.photos[0]
              ? profile.photos[0].value
              : null,
        });

        await newUser.save();
        return done(null, newUser);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

// These are required by Passport but we use JWT so they just pass through
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;
