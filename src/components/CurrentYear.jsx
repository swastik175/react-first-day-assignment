import React from 'react';

export default function CurrentYear() {
  return <p style={{ fontWeight: 'bold' }}>The current year is {new Date().getFullYear()}</p>;
}
