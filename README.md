# Welcome to digital Standoff!

You can now play your favorite card game on the web!

## Deployment:
To deploy changes, add/commit/push changes to feature branch, then merge with main via pull request.
Then, from main branch, run these commands:
```
npm run build
npm run deploy
```

## Gameplay Loop:
1. select-card (confirm)
2. select-target (confirm)
3. attack
    1. roll-dice-power
    2. roll-evade-dice
    3. deal-damage
4. finish-round
