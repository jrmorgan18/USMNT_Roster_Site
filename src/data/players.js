import board from './big-board.json'
import additional from './additional-players.json'
import portraits from './player-portraits.json'
const positions = { GK: 'GK', CB: 'DEF', FB: 'DEF', FBW: 'DEF', DM: 'MID', CM: 'MID', AM: 'MID', W: 'FWD', ST: 'FWD' }
export const boardSnapshot = board.updated_on
export const boardUrl = 'https://dualeights.com/soccer/project-2030/big-board/'
export const articleUrl = 'https://dualeights.com/soccer/project-2030/big-board-october-2026-update/'
export const boardCount = board.players.length
export const additionalCount = additional.players.length
// big-board.json is an exact copy of the published board. Candidates who are not on
// the board live in additional-players.json and have no rank or scores until the board
// adds them. Keep existing IDs so saved squads still load.
export const players = [...board.players, ...additional.players].map((player, index) => ({
  ...portraits[player.profile], profile: player.profile, name: player.name,
  position: positions[player.position], boardPosition: player.position,
  club: player.club, league: player.league, rank: player.rank,
  currentScore: player.current_score, score2030: player.score_2030, number: null,
  onBoard: index < boardCount,
}))
export const positionGroups = { ALL: 'All positions', GK: 'Goalkeepers', DEF: 'Defenders', MID: 'Midfielders', FWD: 'Forwards' }
