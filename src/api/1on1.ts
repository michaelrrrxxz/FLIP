import axios from 'axios'

const API_URL = import.meta.env.VITE_1ON1_API

export async function getStandings() {

  const res = await axios.get(API_URL)

  return res.data
    .slice(2)
    .map((item: any) => {
      const w = Number(item["May 31, 2026"] || 0)
      const t = Number(item["undefined"] || 0)

      return {
        Name: item["Last Updated"],
        Win: w,
        Loss: t - w,
        Total: t
      }
    })
}