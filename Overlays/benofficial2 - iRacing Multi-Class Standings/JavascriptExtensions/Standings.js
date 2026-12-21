/*
    benofficial2's Official Overlays
    Copyright (C) 2023-2026 benofficial2

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

function getStandingsProp(classIdx, rowIdx, prop)
{
    return $prop('benofficial2.Standings.Class' + format(classIdx, '00') 
        + '.Row' + format(rowIdx, '00')
        + '.' + prop);
}

function getStandingsClassProp(classIdx, prop)
{
    return $prop('benofficial2.Standings.Class' + format(classIdx, '00') 
        + '.' + prop);
}

function isDividerVisible(classIdx)
{
    return isnull($prop('benofficial2.Standings.Class' + format(classIdx, '00') + '.LeadFocusedDividerVisible'), false);
}

function isLeadFocusedRow(classIdx, rowIdx)
{
    const leadFocusedRows = $prop('benofficial2.Standings.LeadFocusedRows');
    return isDividerVisible(classIdx) && (rowIdx < leadFocusedRows);
}

function getTireCompoundVisible(classIdx, rowIdx)
{
    const visible = isnull(getStandingsProp(classIdx, rowIdx, 'TireCompoundVisible'), false);
    if (!visible) 
        return false;

    // Hide before the race start
    //if (isRace()) 
    //    return isRaceStarted();

    const connected = getStandingsProp(classIdx, rowIdx, 'Connected');
    return connected;
}

function getLapTimingVisible(classIdx, rowIdx)
{
    if (isRace())
    {
        // Show timing before race starts so that we can see the qual times
        if (!isRaceStarted())
            return true;

        // Wait until driver completed 1 lap before showing lap timing (best / last lap)
        // Avoids showing stale data (bug in iRacing SDK)
        const lap = isnull(getStandingsProp(classIdx, rowIdx, 'CurrentLap'), 0);
        if(lap == 1) 
            return false;
    }
    return true;
}

function getStandingsTextColor(classIdx, rowIdx)
{
    if (!getStandingsProp(classIdx, rowIdx, 'IsHighlighted'))
        return 'White'
        
    return $prop('variable.PlayerNameTextColor')
}

function getLicenseColor(classIdx, rowIdx)
{
    const license = isnull(getStandingsProp(classIdx, rowIdx, 'License'), 'R');
    if (license == 'P')
        return '#7C00FF'

    if (license == 'A')
        return '#006EFF'

    if (license == 'B')
        return '#33CC00'

    if (license == 'C')
        return '#FFCC00'

    if (license == 'D')
        return '#FF6600'

    if (license == 'R')
        return '#E1251B'

    return '#808085'
}

function getLicenseTextColor(classIdx, rowIdx)
{
    const license = isnull(getStandingsProp(classIdx, rowIdx, 'License'), 'R');
    if (license == 'P')
        return '#B066FF'

    if (license == 'A')
        return '#66A8FF'

    if (license == 'B')
        return '#85E066'

    if (license == 'C')
        return '#FFE066'

    if (license == 'D')
        return '#FFA366'

    if (license == 'R')
        return '#ED7C66'

    return '#AEAEB0'
}

function getLicenseBackColor(classIdx, rowIdx)
{
    const license = isnull(getStandingsProp(classIdx, rowIdx, 'License'), 'R');
    if (license == 'P')
        return '#6935036F'

    if (license == 'A')
        return '#69032F6F'

    if (license == 'B')
        return '#69175509'

    if (license == 'C')
        return '#6950410A'

    if (license == 'D')
        return '#69692C09'

    if (license == 'R')
        return '#695D1214'

    return '#6937373F'
}

function getClassColor(classIdx)
{
    return isnull(getStandingsClassProp(classIdx, 'Color'), 'White');
}

function getClassTextColor(classIdx)
{
    return isnull(getStandingsClassProp(classIdx, 'TextColor'), 'Black');
}

function getClassSof(classIdx)
{
    return isnull(getStandingsClassProp(classIdx, 'Sof'), 0);
}

function truncateToDecimal(num, decimals) 
{
  const factor = Math.pow(10, decimals)
  return (Math.floor(num * factor) / factor).toFixed(decimals)
}

function formatSafetyRating(license, sr)
{
    let rating = String(license) + ' '

    if (Number(sr) <= 0.01)
        return rating + '--'
    
    return rating + truncateToDecimal(sr, 1)
}

function formatIRating(iRating)
{
    if (Number(iRating) / 1000 <= 0.01)
        return '--'
    
    return truncateToDecimal(Number(iRating) / 1000, 1) + 'k';
}