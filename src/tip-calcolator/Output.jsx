import React from 'react'

export default function Output({bill,tip}) {
  return (
    <div>
        you pay {bill + tip} ({bill}$ + {tip}$ tip)
    </div>
  )
}
