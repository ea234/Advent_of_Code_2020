import { sprintf } from "sprintf-js";

/*
 * npm install sprintf-js
 * npm install --save-dev @types/sprintf-js
 */

/*
 * ---- Packed and Ready in 2020 ----
 *
 * https://aoc.infi.nl/2020
 *
 * https://github.com/ea234/Advent_of_Code_2020/blob/main/src/aoc_2020__infi__Bepakt_En_Bezakt.ts
 * 
 * In the unusual year of 2020, the magic of Santa Claus turns out to be just as 
 * amazing as ever. Despite ordinary people considering it a strange year, things
 * are going surprisingly well at the North Pole this year.
 * 
 * The elves have sorted and counted the wishes of all the children who sent in their
 * lists in record time. The presents have been bought and wrapped, and all the parcels
 * are ready. They only need to be placed into a bag so that Santa Claus can take them
 * along on Christmas Eve.
 * 
 * This is the only thing the elves need a little help with this year, as they don't
 * know how large the bag needs to be. Thanks to Santa's magic and the supersonic speed
 * of the sleigh pulled by the reindeer, the parcels and the bag appear two-dimensional
 * during transportation.
 * 
 * Furthermore, by magical means, all the parcels are exactly the same size when they
 * are placed into the bag. The elves also know that, in order to achieve an optimal
 * ratio between the amount of material needed to make the bag and its capacity, the
 * bag must have the shape of a regular octagon during transportation.
 * 
 * Since only whole parcels can fit inside the bag, the elves cannot use the well-known
 * formulas for calculating area. Therefore, they have asked for help with the necessary
 * calculations.
 * 
 * Requirements
 *   - The bag must be placed on the bottom of the sleigh with one of 
 *     its flat sides facing down.
 *   - All eight sides of the bag must be exactly the same length.
 *   - The slanted sides of the bag must form an angle of 135 degrees.
 *   - Each 1×1 square inside the bag represents space for one parcel.
 * 
 * Legend
 *     ¯    : Bottom
 *     /  \ : Slanted side
 *     |    : Side
 *     _    : Top
 *     .    : Space for one parcel
 * 
 * 
 * Octagon with side length 1
 *   _
 *  /.\
 * |...|
 *  \./
 *   ¯
 * The number of parcels that fit inside this bag is 5.
 * 
 * 
 * Octagon with side length 2
 *    __
 *   /..\
 *  /....\
 * |......|
 * |......|
 *  \..../
 *   \../
 *    ¯¯
 * The number of parcels that fit inside this bag is 24.
 * 
 * 
 * Octagon with side length 3
 *     ___
 *    /...\
 *   /.....\
 *  /.......\
 * |.........|
 * |.........|
 * |.........|
 *  \......./
 *   \...../
 *    \.../
 *     ¯¯¯
 * The number of parcels that fit inside this bag is 57.
 * 
 * 
 * Additional examples
 *     - A bag with side length 1 can hold 5 parcels.
 *     - A bag with side length 4 can hold 104 parcels.
 *     - A bag with side length 10 can hold 680 parcels.
 *     - A bag with side length 25 can hold 4,325 parcels.
 * 
 * The Netherlands currently has a population of 17,474,944 inhabitants. The elves
 * would like to put all the presents for the Netherlands into a single bag.
 * 
 * 
 * infi@nerd-pc ? ~/aoc2020 ?1581
 * 
 * Checking...? CORRECT
 * 
 * ---- Part 2 ----
 * To make a bag, the elves naturally need enough fabric. The bag consists of:
 * 
 *     A bottom ?
 *     The sloping sides / or \
 *     The side panels |
 *     The top _
 * 
 * Conclusion
 *     For a bag with a side length of 1, 8 pieces of fabric are needed.
 *     For a bag with a side length of 4, 32 pieces of fabric are needed.
 *     For a bag with a side length of 25, 200 pieces of fabric are needed.
 * 
 * During his journey, Santa Claus can carry all the presents for one continent in a 
 * single bag. The elves prepare all the bags in advance at the North Pole. After
 * visiting each continent, Santa briefly returns to the North Pole to pick up 
 * the next bag.
 * 
 * The elves know how many presents need to be delivered to each continent:
 * 
 *     Asia: 4,541,396,896
 *     Africa: 1,340,812,277
 *     Europe: 747,701,769
 *     South America: 430,855,650
 *     North America: 368,995,941
 *     Oceania: 42,712,683
 * 
 * How many pieces of fabric do the elves need to buy at minimum to make all the bags?
 * 
 * 
 * 
 * ----------------------------------------------------------------
 * 
 *     / 1111 \    
 *    /S 1111 S\   
 *   /SS 1111 SS\  
 *  /SSS 1111 SSS\ 
 * 
 * |4444 5555 2222|
 * |4444 5555 2222|
 * |4444 5555 2222|
 * |4444 5555 2222|
 * 
 *  \SSS 3333 SSS/ 
 *   \SS 3333 SS/  
 *    \S 3333 S/   
 *     \ 3333 /    
 * 
 * 
 * /home/ea234/.nvm/versions/node/v22.23.4/bin/node --experimental-network-inspection ./dist/infi/aoc_2020__infi__Bepakt_En_Bezakt.js
 * 
 * Infi Challenge 2020: Packed and Ready
 * 
 * side_length_input      |      4 |      5 |      6 |      7 |     10 |     15 |     25 |       4180 |       1394 |       1500 |       1600 |
 * 
 * volume_1_square        |     16 |     25 |     36 |     49 |    100 |    225 |    625 |   17472400 |    1943236 |    2250000 |    2560000 |
 * volume_5_squares       |     80 |    125 |    180 |    245 |    500 |   1125 |   3125 |   87362000 |    9716180 |   11250000 |   12800000 |
 * 
 * edge_volume_1          |      6 |     10 |     15 |     21 |     45 |    105 |    300 |    8734110 |     970921 |    1124250 |    1279200 |
 * edge_volume_4          |     24 |     40 |     60 |     84 |    180 |    420 |   1200 |   34936440 |    3883684 |    4497000 |    5116800 |
 * 
 * octagon_volume         |    104 |    165 |    240 |    329 |    680 |   1545 |   4325 |  122298440 |   13599864 |   15747000 |   17916800 |
 * 
 * Nr   1  - MIN  1393    13580357  - CENTER  1394    13599864  - MAX  4181   122356965  -      17474944    Diff    3875080
 * Nr   2  - MIN  1394    13599864  - CENTER  2787    54366009  - MAX  4181   122356965  -      17474944    Diff  -36891065
 * Nr   3  - MIN  1394    13599864  - CENTER  2090    30572520  - MAX  2787    54366009  -      17474944    Diff  -13097576
 * Nr   4  - MIN  1394    13599864  - CENTER  1742    21238464  - MAX  2090    30572520  -      17474944    Diff   -3763520
 * Nr   5  - MIN  1394    13599864  - CENTER  1568    17207232  - MAX  1742    21238464  -      17474944    Diff     267712
 * Nr   6  - MIN  1568    17207232  - CENTER  1655    19169865  - MAX  1742    21238464  -      17474944    Diff   -1694921
 * Nr   7  - MIN  1568    17207232  - CENTER  1611    18164025  - MAX  1655    19169865  -      17474944    Diff    -689081
 * Nr   8  - MIN  1568    17207232  - CENTER  1589    17671269  - MAX  1611    18164025  -      17474944    Diff    -196325
 * Nr   9  - MIN  1568    17207232  - CENTER  1578    17427432  - MAX  1589    17671269  -      17474944    Diff      47512
 * Nr  10  - MIN  1578    17427432  - CENTER  1583    17538057  - MAX  1589    17671269  -      17474944    Diff     -63113
 * Nr  11  - MIN  1578    17427432  - CENTER  1580    17471640  - MAX  1583    17538057  -      17474944    Diff       3304
 * Nr  12  - MIN  1580    17471640  - CENTER  1581    17493765  - MAX  1583    17538057  -      17474944    Diff     -18821
 * Nr  13  - MIN  1580    17471640  - CENTER  1580    17471640  - MAX  1581    17493765  -      17474944    Diff       3304
 * Nr  13  - MIN  1580    17471640  - CENTER  1580    17471640  - MAX  1581    17493765  -      17474944    Diff       3304
 * 
 * Side length  1577  Volume   17405349   -   17474944    Diff      69595
 * Side length  1578  Volume   17427432   -   17474944    Diff      47512
 * Side length  1579  Volume   17449529   -   17474944    Diff      25415
 * Side length  1580  Volume   17471640   -   17474944    Diff       3304
 * Side length  1581  Volume   17493765   -   17474944    Diff     -18821
 * 
 * ASIA             Parcels 4541396896  Side Length      25472  Fabric     203776
 * AFRICA           Parcels 1340812277  Side Length      13841  Fabric     110728
 * EUROPE           Parcels  747701769  Side Length      10336  Fabric      82688
 * SOUTH AMERICA    Parcels  430855650  Side Length       7846  Fabric      62768
 * NORTH AMERICA    Parcels  368995941  Side Length       7261  Fabric      58088
 * OCEANIA          Parcels   42712683  Side Length       2471  Fabric      19768
 * 
 * Result Part 1 = 1581
 * Result Part 1 = 537816
 * 
 * Infi - End
 * 
 */

type PropertieValues = Record< string, number >;

let hash_map_value : PropertieValues = {};

const MAP_VALUES_SIDE_LENGTH = "SL"

const POPULATION_NL         : number =    17_474_944;

const PARCELS_ASIA          : number = 4_541_396_896;
const PARCELS_AFRICA        : number = 1_340_812_277;
const PARCELS_EUROPE        : number =   747_701_769;
const PARCELS_SOUTH_AMERICA : number =   430_855_650;
const PARCELS_NORTH_AMERICA : number =   368_995_941;
const PARCELS_OCEANIA       : number =    42_712_683;


function setMapValue( pMapNr : string, pKey : string, pValue : number ) : void
{
    hash_map_value[ "M_" + pMapNr + "_K" + pKey ] = pValue;
}


function getMapValue( pMapNr : string, pKey : string ) : number
{
    return hash_map_value[ "M_" + pMapNr + "_K" + pKey ] ?? 0;
}


function calcEdgeVolume( pEdgeLength : number ): number 
{
    /*
     * https://de.wikipedia.org/wiki/Gau%C3%9Fsche_Summenformel 
     * 
     * And just because its there
     * https://nl.wikipedia.org/wiki/Somformule_van_Gauss 
     * 
     * Sorry, no english page available (in 2026)
     */

    return ( pEdgeLength * ( pEdgeLength + 1 ) ) / 2;
}


function calcOctagonVolume( pInputSideLength : number ) : number
{
    if ( pInputSideLength < 2 ) return 1;

    let cur_map_prefix : string = MAP_VALUES_SIDE_LENGTH + pInputSideLength;

    let volume_1_square = pInputSideLength * pInputSideLength;

    let volume_5_squares = volume_1_square * 5;

    let edge_volume_1 = calcEdgeVolume( pInputSideLength - 1 );

    let edge_volume_4 = edge_volume_1 * 4;

    setMapValue( cur_map_prefix, "volume_1_square",   volume_1_square                  );
    setMapValue( cur_map_prefix, "volume_5_squares",  volume_5_squares                 );
    setMapValue( cur_map_prefix, "edge_volume_1",     edge_volume_1                    );
    setMapValue( cur_map_prefix, "edge_volume_4",     edge_volume_4                    );
    setMapValue( cur_map_prefix, "octagon_volume",    edge_volume_4 + volume_5_squares );

    setMapValue( cur_map_prefix, "side_length_input", pInputSideLength                 );

    return edge_volume_4 + volume_5_squares;
}


function calcSideLength( pNumberOfParcels : number, pKnzDebug : boolean = true ) : number 
{
    let octagon_value_target    : number = pNumberOfParcels;

    let side_length_upper_bound : number = Math.ceil( Math.sqrt( octagon_value_target ) );

    let side_length_lower_bound : number = Math.floor( side_length_upper_bound / 3 );

    let side_length_center      : number = Math.floor( ( side_length_upper_bound - side_length_lower_bound ) / 2 );

    let octagon_volume_max      : number = calcOctagonVolume( side_length_upper_bound );

    let octagon_volume_min      : number = calcOctagonVolume( side_length_lower_bound );

    let octagon_volume_center   : number = calcOctagonVolume( side_length_center );
    
    let side_length_old         : number = -1;

    let iteration_counter       : number =  0;

    while ( ( side_length_old != side_length_center ) && ( octagon_volume_center != octagon_value_target ) && ( iteration_counter < 50 ) )
    {
        iteration_counter++;

        side_length_old = side_length_center;

        if ( pKnzDebug )
        {
            wl( sprintf( "Nr %3d  - MIN %5d  %10d  - CENTER %5d  %10d  - MAX %5d  %10d  -    %10d    Diff %10d", iteration_counter, side_length_lower_bound, octagon_volume_min, side_length_center, octagon_volume_center, side_length_upper_bound, octagon_volume_max, octagon_value_target, ( octagon_value_target - octagon_volume_center ) ) );
        }

        /*
         * Determine new center 
         */
             if ( octagon_volume_center > octagon_value_target ) { side_length_upper_bound = side_length_center; }
        else if ( octagon_volume_center < octagon_value_target ) { side_length_lower_bound = side_length_center; }

        side_length_center = side_length_lower_bound + Math.floor( ( side_length_upper_bound - side_length_lower_bound ) / 2 );

        octagon_volume_max = calcOctagonVolume( side_length_upper_bound );

        octagon_volume_min = calcOctagonVolume( side_length_lower_bound );

        octagon_volume_center = calcOctagonVolume( side_length_center );
    }

    if ( pKnzDebug )
    {
        wl( sprintf( "Nr %3d  - MIN %5d  %10d  - CENTER %5d  %10d  - MAX %5d  %10d  -    %10d    Diff %10d", iteration_counter, side_length_lower_bound, octagon_volume_min, side_length_center, octagon_volume_center, side_length_upper_bound, octagon_volume_max, octagon_value_target, ( octagon_value_target - octagon_volume_center ) ) );
        wl( "" );
        wl( "" );
    }

    let result_part_01 : number = 0;

    for ( let side_length_cur = side_length_center - 3; side_length_cur < side_length_upper_bound + 5; side_length_cur++ )
    {
        iteration_counter++;

        side_length_old = side_length_center;

        octagon_volume_center = calcOctagonVolume( side_length_cur );

        if ( pKnzDebug )
        {
          wl( sprintf( "Side length %5d  Volume %10d   - %10d    Diff %10d", side_length_cur, octagon_volume_center, octagon_value_target, ( octagon_value_target - octagon_volume_center ) ) );
        }

        if ( ( octagon_value_target - octagon_volume_center ) <= 0 )
        {
            result_part_01 = side_length_cur;

            break;
        }
    }
  
    return result_part_01;
}


function wl( pString : string ) // wl = short for "writeLog"
{
    console.log( pString );
}


function constructRow( pDebugSideLength : number[], pKey : string  ) : string 
{
    let str_result = sprintf( "%-22s", pKey ) + " | ";

    for ( const cur_side_length of pDebugSideLength ) 
    {
        if ( cur_side_length < 60 )
        {
            str_result += sprintf( "%6d", getMapValue( MAP_VALUES_SIDE_LENGTH + cur_side_length, pKey ) ) + " | ";
        }
        else
        {
            str_result += sprintf( "%10d", getMapValue( MAP_VALUES_SIDE_LENGTH + cur_side_length, pKey ) ) + " | ";
        }
    }

    return str_result + "\n";
}


function getDebugMapValue( pDebugSideLength : number[] ) : string 
{
    let str_result : string = "";

    str_result += "\n";
    str_result += constructRow( pDebugSideLength, "side_length_input" );
    str_result += "\n";
    str_result += constructRow( pDebugSideLength, "volume_1_square"   );
    str_result += constructRow( pDebugSideLength, "volume_5_squares"  );
    str_result += "\n";
    str_result += constructRow( pDebugSideLength, "edge_volume_1"     );
    str_result += constructRow( pDebugSideLength, "edge_volume_4"     );
    str_result += "\n";
    str_result += constructRow( pDebugSideLength, "octagon_volume"    );

    return str_result;
}


wl( "" );
wl( "Infi Challenge 2020: Packed and Ready" );
wl( "" );

let side_length_calc      : number[] = [ 4, 5, 6, 7, 10, 15, 25, 4180, 1394, 1500, 1600 ];

for ( const cur_side_length of side_length_calc ) 
{
    calcOctagonVolume( cur_side_length );
}

wl( getDebugMapValue( side_length_calc ) );

wl( "" );
wl( "" );

let result_part_01            : number = calcSideLength( POPULATION_NL, true );

let side_length_asia          : number = calcSideLength( PARCELS_ASIA,          false );
let side_length_africa        : number = calcSideLength( PARCELS_AFRICA,        false );
let side_length_europe        : number = calcSideLength( PARCELS_EUROPE,        false );
let side_length_south_america : number = calcSideLength( PARCELS_SOUTH_AMERICA, false );
let side_length_north_america : number = calcSideLength( PARCELS_NORTH_AMERICA, false );
let side_length_oceania       : number = calcSideLength( PARCELS_OCEANIA,       false );

let fabric_asia               : number = side_length_asia          * 8;
let fabric_africa             : number = side_length_africa        * 8;
let fabric_europe             : number = side_length_europe        * 8;
let fabric_south_america      : number = side_length_south_america * 8;
let fabric_north_america      : number = side_length_north_america * 8;
let fabric_oceania            : number = side_length_oceania       * 8;

let result_part_02            : number = fabric_asia + fabric_africa + fabric_europe + fabric_south_america + fabric_north_america + fabric_oceania;

wl( "" );
wl( "" );
wl( sprintf( "%-15s  Parcels %10d  Side Length %10d  Fabric %10d ", "ASIA",          PARCELS_ASIA,          side_length_asia,          fabric_asia          ) );
wl( sprintf( "%-15s  Parcels %10d  Side Length %10d  Fabric %10d ", "AFRICA",        PARCELS_AFRICA,        side_length_africa,        fabric_africa        ) );
wl( sprintf( "%-15s  Parcels %10d  Side Length %10d  Fabric %10d ", "EUROPE",        PARCELS_EUROPE,        side_length_europe,        fabric_europe        ) );
wl( sprintf( "%-15s  Parcels %10d  Side Length %10d  Fabric %10d ", "SOUTH AMERICA", PARCELS_SOUTH_AMERICA, side_length_south_america, fabric_south_america ) );
wl( sprintf( "%-15s  Parcels %10d  Side Length %10d  Fabric %10d ", "NORTH AMERICA", PARCELS_NORTH_AMERICA, side_length_north_america, fabric_north_america ) );
wl( sprintf( "%-15s  Parcels %10d  Side Length %10d  Fabric %10d ", "OCEANIA",       PARCELS_OCEANIA,       side_length_oceania,       fabric_oceania       ) );
wl( "" );
wl( "" );
wl( "Result Part 1 = " + result_part_01 );
wl( "Result Part 1 = " + result_part_02 );
wl( "" );
wl( "Infi - End " );
