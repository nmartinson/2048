# Game Collection

A collection of classic browser games, including 2048 and Flappy Bird.

## Games Included

### 2048
A small clone of [1024](https://play.google.com/store/apps/details?id=com.veewo.a1024), based on [Saming's 2048](http://saming.fr/p/2048/) (also a clone). 2048 was indirectly inspired by [Threes](https://asherv.com/threes/).

**How to play:** Use your arrow keys to move the tiles. When two tiles with the same number touch, they merge into one! Reach the 2048 tile to win.

**Play it:** [2048 Game](games/2048/)

### Flappy Bird
A classic Flappy Bird game where you navigate through pipes by clicking or pressing space to flap.

**How to play:** Click or press SPACE to make the bird flap. Avoid the pipes and try to get the highest score!

**Play it:** [Flappy Bird Game](games/flappy-bird/)

## Game Collection Menu

Visit the [Game Collection Menu](games-menu.html) to see all available games and choose which one to play.

## Project Structure

```
index.html                  Redirects to game collection menu
games-menu.html             Game selection interface
games/
  2048/
    index.html              2048 game page
  flappy-bird/
    index.html              Flappy Bird game page
    flappy_bird.js          Flappy Bird game logic
style/
  main.scss                 Authored stylesheet (SCSS source)
  helpers.scss              SCSS mixins
  main.css                  Compiled CSS output
  fonts/                    Web font files
js/
  bind_polyfill.js          Function.prototype.bind polyfill
  classlist_polyfill.js     element.classList polyfill
  animframe_polyfill.js     requestAnimationFrame polyfill
  keyboard_input_manager.js Input layer (keyboard + touch + buttons)
  html_actuator.js          Rendering layer (DOM manipulation)
  grid.js                   Grid data structure
  tile.js                   Tile data structure
  local_storage_manager.js  Persistence layer
  game_manager.js           Game logic and orchestration
  application.js            Bootstrap for 2048 game
```

## 2048 - Original Credits

Made just for fun. [Play the original here!](http://gabrielecirulli.github.io/2048/)

The official app can also be found on the [Play Store](https://play.google.com/store/apps/details?id=com.gabrielecirulli.app2048) and [App Store!](https://itunes.apple.com/us/app/2048-by-gabriele-cirulli/id868076805)

### Contributions

[Anna Harren](https://github.com/iirelu/) and [sigod](https://github.com/sigod) are maintainers for this repository.

Other notable contributors:

 - [TimPetricola](https://github.com/TimPetricola) added best score storage
 - [chrisprice](https://github.com/chrisprice) added custom code for swipe handling on mobile
 - [marcingajda](https://github.com/marcingajda) made swipes work on Windows Phone
 - [mgarciaisaia](https://github.com/mgarciaisaia) added support for Android 2.3

Many thanks to [rayhaanj](https://github.com/rayhaanj), [Mechazawa](https://github.com/Mechazawa), [grant](https://github.com/grant), [remram44](https://github.com/remram44) and [ghoullier](https://github.com/ghoullier) for the many other good contributions.

### Screenshot

<p align="center">
  <img src="https://cloud.githubusercontent.com/assets/1175750/8614312/280e5dc2-26f1-11e5-9f1f-5891c3ca8b26.png" alt="2048 Screenshot"/>
</p>

That screenshot is fake, by the way. I never reached 2048 :smile:

## Contributing

Changes and improvements are more than welcome! Feel free to fork and open a pull request. Please make your changes in a specific branch and request to pull into `master`! If you can, please make sure the game fully works before sending the PR, as that will help speed up the process.

You can find the same information in the [contributing guide.](https://github.com/gabrielecirulli/2048/blob/master/CONTRIBUTING.md)

## License

This project is licensed under the [MIT license.](https://github.com/gabrielecirulli/2048/blob/master/LICENSE.txt)

## Donations

If you enjoyed the games and feel like buying me coffee, you can donate at the original 2048 creator's BTC address: `1Ec6onfsQmoP9kkL3zkpB6c5sA4PVcXU2i`. Thank you very much!
