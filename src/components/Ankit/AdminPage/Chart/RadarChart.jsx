import React from 'react'
import {Radar} from "react-chartjs-2";
import "chart.js/auto";

export default function RadarChart({chatData}) {
  return (
    <div>
        <Radar data={chatData}/>
    </div>
  )
}
