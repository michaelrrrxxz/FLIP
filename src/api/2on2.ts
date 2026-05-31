import axios from 'axios'

const API_URL = import.meta.env.VITE_2ON2_API

export async function get2on2() {

  const res = await axios.get(API_URL)

  return res.data
    .slice(2)
    .map((item: any) => {
      const w = Number(item["May 4, 2026"] || 0)
      const t = Number(item["undefined"] || 0)

      return {
        Name: item["Last Updated"],
        Win: w,
        Loss: t - w,
        Total: t
      }
    })
}